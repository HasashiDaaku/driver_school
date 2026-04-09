"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useScroll, useVelocity, useTransform, useSpring } from "framer-motion";

/**
 * Ascendency Shaders — Perfection Version (1:1 with Anemolo index6.html)
 * Features:
 * - 90 FOV cinematic perspective
 * - Multi-lane randomized COLOR groups (Ruby, Vanilla, Amber)
 * - Exponential warp distortion [pow(p*20, 2)]
 * - Sticky Parallax integration
 */
const distortionShader = {
  uniforms: {
    uTime: { value: 0 },
    uSpeed: { value: 0 },
    uTravelOffset: { value: 0 }, // Driven by scroll progress
    uFreq: { value: new THREE.Vector2(4, 8) },
    uAmp: { value: new THREE.Vector2(10, 20) },
    uPowY: { value: new THREE.Vector2(20, 2) },
    uTravelLength: { value: 800.0 },
    uFade: { value: new THREE.Vector2(0, 0.6) }, // Horizon bleed in
  },
  vertex: `
    precision highp float;
    
    uniform float uTime;
    uniform float uSpeed;
    uniform float uTravelOffset;
    uniform vec2 uFreq;
    uniform vec2 uAmp;
    uniform vec2 uPowY;
    uniform float uTravelLength;

    attribute float aOffset;
    attribute vec3 aMetrics; // x: lane, y: length, z: individual speed
    attribute vec3 aColor;   // Per-instance color

    varying float vProgress;
    varying vec3 vColor;

    #define PI 3.14159265358979

    float getDistortionX(float progress){
      return (sin(progress * PI * uFreq.x) * uAmp.x * 2.5);
    }

    float getDistortionY(float progress){
      // THE ASCENDENCY HOOK: pow(progress * 20.0, 2.0)
      return (pow(abs(progress * uPowY.x), uPowY.y) + sin(progress * PI * uFreq.y) * uAmp.y);
    }

    vec3 getDistortion(float progress){
      return vec3(
        getDistortionX(progress) - getDistortionX(0.02),
        getDistortionY(progress) - getDistortionY(0.05),
        0.0
      );
    }

    void main() {
      vColor = aColor;
      vec3 pos = position;

      // 1. Scale length
      pos.z *= aMetrics.y;

      // 2. Loop logic (per-vertex progress + scroll offset)
      // Including uTravelOffset for the Parallax feel
      float loopProgress = mod(aOffset + uTime * aMetrics.z * (0.2 + uSpeed * 0.3) + uTravelOffset, 1.0);
      float worldZ = pos.z - (loopProgress * uTravelLength);
      
      float progress = abs(worldZ / uTravelLength);
      vProgress = progress;

      vec3 transformed = pos;
      transformed.z = worldZ;
      transformed.x += aMetrics.x;
      
      // Apply the exponential warp
      transformed += getDistortion(progress);

      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragment: `
    precision highp float;
    varying vec3 vColor;
    varying float vProgress;

    void main() {
      // Clean horizon fade out
      float alpha = smoothstep(0.0, 0.1, vProgress) * smoothstep(1.0, 0.75, vProgress);
      gl_FragColor = vec4(vColor, alpha * 0.85);
      if (gl_FragColor.a < 0.01) discard;
    }
  `,
};

function Trails({ scrollSpeed, scrollTravel }: { scrollSpeed: any, scrollTravel: any }) {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const count = 160; // Denser field for full-width 90 FOV

  const trailGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.33, 20, 1, 100);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, 10);
    return geo;
  }, []);

  // Authentic Ascendency Color Palette
  const palette = [
    new THREE.Color("#FF322F"), // Deep Ruby
    new THREE.Color("#FDFDF0"), // Vanilla
    new THREE.Color("#F5A623"), // Amber
    new THREE.Color("#D48B0F"), // Burnt Orange
  ];

  const { offsets, metrics, colors } = useMemo(() => {
    const off = new Float32Array(count);
    const met = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      off[i] = Math.random();
      met[i * 3] = (Math.random() - 0.5) * 120; // Wide lane spread
      met[i * 3 + 1] = 1.0 + Math.random() * 4.0;
      met[i * 3 + 2] = 0.4 + Math.random() * 0.4;

      // Randomly pick from the palette
      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { offsets: off, metrics: met, colors: col };
  }, [count]);

  const materialRef = useRef<THREE.ShaderMaterial>(null!);

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime * 0.15;
      materialRef.current.uniforms.uSpeed.value = scrollSpeed.get();
      materialRef.current.uniforms.uTravelOffset.value = scrollTravel.get();
    }

    const matrix = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      meshRef.current.setMatrixAt(i, matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[trailGeo, undefined, count]}>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={distortionShader.vertex}
        fragmentShader={distortionShader.fragment}
        uniforms={useMemo(() => THREE.UniformsUtils.clone(distortionShader.uniforms), [])}
      />
      <instancedBufferAttribute attach="geometry-attributes-aOffset" args={[offsets, 1]} />
      <instancedBufferAttribute attach="geometry-attributes-aMetrics" args={[metrics, 3]} />
      <instancedBufferAttribute attach="geometry-attributes-aColor" args={[colors, 3]} />
    </instancedMesh>
  );
}

export default function TrailLights({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const velocity = useVelocity(scrollYProgress);

  // Create speed and travel parallax buffers
  const rawSpeed = useTransform(velocity, [-2, 0, 2], [1.5, 0, 1.5]);
  const speed = useSpring(rawSpeed, { stiffness: 40, damping: 25 });

  // Parallax Travel: Moves you forward as you scroll down
  const travel = useSpring(scrollYProgress, { stiffness: 30, damping: 20 });

  return (
    <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none z-0">
      <div className="sticky top-0 h-screen w-full opacity-45 overflow-hidden">
        <Canvas
          camera={{ position: [0, 8, -5], fov: 90, near: 1, far: 1200 }}
          dpr={[1, 2]}
          gl={{ antialias: false, depth: false, powerPreference: "high-performance" }}
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        >
          <Trails scrollSpeed={speed} scrollTravel={travel} />
          {/* Fog for the horizon depth */}
          <color attach="background" args={["#1C2B5A"]} />
        </Canvas>
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C2B5A] via-transparent to-[#1C2B5A] opacity-60" />
      </div>
    </div>
  );
}
