"use client";

import { LazyMotion } from "framer-motion";
import { ReactNode } from "react";

/**
 * FEATURE_LOADER: Dynamic hydration for the Framer Motion engine.
 * Ensures the animation logic is deferred until hydration to improve LCP/FCP.
 */
const loadFeatures = () => 
  import("framer-motion").then((res) => res.domMax);

/**
 * AnimationProvider — Optimization Component
 * 
 * Wraps the application in Framer Motion's LazyMotion provider.
 * This ensures that the heavy animation "engine" is only loaded 
 * when needed, reducing the initial Main Bundle size by ~30kb.
 */
export default function AnimationProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
