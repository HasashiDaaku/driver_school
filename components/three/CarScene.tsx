"use client";

import { useRef, useEffect, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { Environment, ContactShadows } from "@react-three/drei";
import { useReducedMotion, MotionValue } from "framer-motion";
import * as THREE from "three";
// @ts-ignore
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader";
// @ts-ignore
import { MTLLoader } from "three/examples/jsm/loaders/MTLLoader";

/* ─── Types ──────────────────────────────────────────────────────── */
interface CarModelProps {
  scrollProgress: number | MotionValue<number>; // 0‥1, drives model Y rotation
}

interface CarSceneProps {
  scrollProgress?: number | MotionValue<number>;
  className?: string;
}

/* ─── CarModel ───────────────────────────────────────────────────── */
/**
 * Loads car_test.glb, plays the first animation clip at half speed,
 * and syncs Y-axis rotation to the parent scroll progress.
 */
function CarModel({ scrollProgress }: CarModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const fallbackRef = useRef<THREE.Group>(null);
  const timerRef = useRef<any>(null);
  const shouldReduceMotion = useReducedMotion();

  // Ref to track the assembly progress (0 to 1)
  const assemblyRef = useRef({
    progress: 0,
    started: false,
    initialTransforms: new Map<THREE.Object3D, { pos: THREE.Vector3, quat: THREE.Quaternion, offset: THREE.Vector3, rotOffset: THREE.Euler }>()
  });

  // Load the High-Fidelity OBJ + MTL
  const materials = useLoader(MTLLoader, "/models/Volkswagen_T-Roc.mtl");
  const object = useLoader(OBJLoader, "/models/Volkswagen_T-Roc_fast.obj", (loader) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  // Material Sanitization & Assembly Initialization
  useEffect(() => {
    if (!object) return;

    const transforms = assemblyRef.current.initialTransforms;
    transforms.clear();

    object.traverse((child: THREE.Object3D) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;

        // Recompute normals for the minified 'fast' OBJ
        mesh.geometry.computeVertexNormals();

        // 1. Cache original transform
        transforms.set(mesh, {
          pos: mesh.position.clone(),
          quat: mesh.quaternion.clone(),
          // 2. Generate cinematic "scatter" offsets
          offset: new THREE.Vector3(
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 4,
            (Math.random() - 0.5) * 4
          ),
          rotOffset: new THREE.Euler(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
          )
        });

        // 3. Apply high-gloss palette
        const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        materials.forEach(m => {
          if (m instanceof THREE.MeshPhongMaterial) {
            m.shininess = 60;
            m.transparent = false;
          } else if (m instanceof THREE.MeshStandardMaterial) {
            m.roughness = 0.2;
            m.metalness = 0.8;
            m.transparent = false;
          }
        });
      }
    });

    assemblyRef.current.started = true;
  }, [object]);

  // Initialize Timer
  useEffect(() => {
    // @ts-ignore
    if ((THREE as any).Timer) {
      timerRef.current = new (THREE as any).Timer();
    }
  }, []);

  // Measure size
  const box = new THREE.Box3().setFromObject(object);
  const size = new THREE.Vector3();
  box.getSize(size);
  const isEmpty = size.length() < 0.1;

  // Assembly + Scroll-driven rotation + subtle idle float
  useFrame((state, delta) => {
    let elapsed = state.clock.elapsedTime;

    if (timerRef.current) {
      timerRef.current.update(state.clock.elapsedTime * 1000);
      elapsed = timerRef.current.getElapsed();
    }

    // A. Handle Assembly Animation (2.0s duration)
    if (assemblyRef.current.started && assemblyRef.current.progress < 1) {
      // Speed up assembly slightly if reduced motion is preferred, or just skip it
      const speed = shouldReduceMotion ? 2.5 : 0.8;
      assemblyRef.current.progress = Math.min(1, assemblyRef.current.progress + delta * speed);

      const p = assemblyRef.current.progress;
      // Exponential smoothing for "locking in" feel
      const t = 1 - Math.pow(1 - p, 3);

      assemblyRef.current.initialTransforms.forEach((data, mesh) => {
        // Position: Start + Offset * (1-t) -> Start
        mesh.position.lerpVectors(
          data.pos.clone().add(data.offset.clone().multiplyScalar(1 - t)),
          data.pos,
          t
        );

        // Rotation: Slightly jittered -> Original
        if (t < 1) {
          mesh.rotation.set(
            data.rotOffset.x * (1 - t) + data.quat.x,
            data.rotOffset.y * (1 - t) + data.quat.y,
            data.rotOffset.z * (1 - t) + data.quat.z
          );
        } else {
          mesh.quaternion.copy(data.quat);
        }
      });
    }

    // B. Handle Scroll and Idle
    const rawProgress = typeof scrollProgress === "number"
      ? scrollProgress
      : scrollProgress.get();

    const targetY = rawProgress * Math.PI * 2;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.04);
      groupRef.current.position.y = shouldReduceMotion ? -0.55 : Math.sin(elapsed * 0.6) * 0.04;
    }
    if (fallbackRef.current) {
      fallbackRef.current.rotation.y = THREE.MathUtils.lerp(fallbackRef.current.rotation.y, targetY + Math.PI * 0.1, 0.03);
      fallbackRef.current.rotation.x = shouldReduceMotion ? 0 : Math.sin(elapsed * 0.4) * 0.05;
      fallbackRef.current.position.y = shouldReduceMotion ? 0 : Math.sin(elapsed * 0.6) * 0.04;
    }
  });

  if (isEmpty) {
    return (
      <group ref={fallbackRef}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.6, 0.4, 0.8]} />
          <meshPhysicalMaterial
            color="#F5A623"
            transmission={0.9}
            thickness={0.5}
            roughness={0.05}
            metalness={0.1}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[0.9, 0.35, 0.7]} />
          <meshPhysicalMaterial color="#FBB93D" transmission={0.85} thickness={0.4} roughness={0} clearcoat={1} />
        </mesh>
        {[-0.5, 0.5].map((x) =>
          [-0.3, 0.3].map((z) => (
            <mesh key={`${x}-${z}`} position={[x, -0.2, z]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.12, 16]} />
              <meshStandardMaterial color="#0E1631" metalness={0.8} roughness={0.2} />
            </mesh>
          ))
        )}
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <primitive
        object={object}
        scale={[0.18, 0.18, 0.18]}
        position={[1.6, -0.45, 0]}
        rotation={[0, Math.PI * 1.5, 0]}
      />
    </group>
  );
}

/* ─── AmbientParticles ────────────────────────────────────────────── */
function AmbientParticles({ count = 1200 }) {
  const pointsRef = useRef<THREE.Points>(null);
  const timerRef = useRef<any>(null);
  const shouldReduceMotion = useReducedMotion();

  // Initialize Timer
  useEffect(() => {
    // @ts-ignore
    if ((THREE as any).Timer) {
      timerRef.current = new (THREE as any).Timer();
    }
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);

    const color1 = new THREE.Color("#F5A623");
    const color2 = new THREE.Color("#FFFFFF");
    const color3 = new THREE.Color("#8AA8D0");

    for (let i = 0; i < count; i++) {
      const r = 5.0;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(Math.random() * 2 - 1);
      const radius = Math.cbrt(Math.random()) * r;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.7;
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const rand = Math.random();
      let c = color1;
      if (rand > 0.6) c = color2;
      if (rand > 0.9) c = color3;

      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (!pointsRef.current || shouldReduceMotion) return;

    let elapsed = state.clock.elapsedTime;
    if (timerRef.current) {
      timerRef.current.update(state.clock.elapsedTime * 1000);
      elapsed = timerRef.current.getElapsed();
    }

    pointsRef.current.rotation.y = elapsed * 0.03;
    pointsRef.current.position.y = Math.sin(elapsed * 0.4) * 0.02;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.02}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ─── CameraRig ──────────────────────────────────────────────────── */
function CameraRig() {
  const { camera, gl } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = gl.domElement;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouse.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.current.y = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [gl]);

  useFrame(() => {
    // Accessibility: Disable camera rig parallax if reduced motion is preferred
    if (shouldReduceMotion) {
      camera.position.x = 0;
      camera.position.y = 0.6;
      camera.lookAt(0, 0, 0);
      return;
    }
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.current.x * 0.18, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.current.y * 0.1 + 0.6, 0.03);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ─── CarScene ───────────────────────────────────────────────────── */
export default function CarScene({ scrollProgress = 0, className = "" }: CarSceneProps) {
  return (
    <div className={`w-full h-full ${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0.6, 3.2], fov: 38 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        /**
         * Context Resilience: Handle GPU resource suspension (e.g., tab switching, system sleep)
         * as identified in the platform diagnostic logs.
         */
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            console.warn("⚠️ [3D Platform] WebGL Context Lost. Suspending render loop.");
          }, false);
          canvas.addEventListener("webglcontextrestored", () => {
            console.log("✅ [3D Platform] WebGL Context Restored. Resuming render loop.");
          }, false);
        }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 3]} intensity={1.6} color="#E8D5A8" castShadow />
        <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#8AA8D0" />
        <hemisphereLight color="#C9A96E" groundColor="#08080D" intensity={0.4} />
        <pointLight position={[0, -0.5, 0]} intensity={0.5} color="#FF6B2C" distance={3} />

        <CameraRig />

        <Suspense fallback={null}>
          <AmbientParticles />
          <CarModel scrollProgress={scrollProgress} />
          <ContactShadows
            position={[0, -0.56, 0]}
            opacity={0.5}
            scale={4.8}
            blur={2}
            far={1.2}
            resolution={128}
            color="#000000"
          />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

