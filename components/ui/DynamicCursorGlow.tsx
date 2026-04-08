"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Renders a slow-lagging soft Amber orb that follows the user's cursor
 * in the background viewport layer to create ambient lighting depth.
 */
export default function DynamicCursorGlow() {
  const mouseX = useMotionValue(-500); // Start off-screen
  const mouseY = useMotionValue(-500);

  // Smooth cinematic springs to create a lagging "heavy" atmosphere effect
  const springX = useSpring(mouseX, { damping: 45, stiffness: 180 });
  const springY = useSpring(mouseY, { damping: 45, stiffness: 180 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Offset by half the width/height (200px) so cursor is centered
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none z-[1] filter blur-[100px] opacity-70 will-change-transform"
      style={{
        x: springX,
        y: springY,
        background: "radial-gradient(circle, rgba(245,166,35,0.25) 0%, rgba(245,166,35,0.08) 40%, transparent 70%)",
      }}
      aria-hidden="true"
    />
  );
}

