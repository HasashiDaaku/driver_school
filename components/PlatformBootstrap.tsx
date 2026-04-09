"use client";

import { useEffect } from "react";
import { platform } from "@/lib/modules/DriverSchoolPlatform";
import { logger } from "@/lib/modules/SystemLogger";

/**
 * PlatformBootstrap — Client Component
 *
 * This is an invisible component that boots the Composite Pattern module tree
 * exactly once when the app first mounts. It uses a client component because
 * useEffect is required to run code after hydration.
 *
 * In development, this logs the full subsystem boot tree to the browser console.
 * In production, the activate() calls are no-ops (guarded by NODE_ENV checks).
 *
 * Placed in: app/layout.tsx
 */
export default function PlatformBootstrap() {
  useEffect(() => {
    logger.log("Platform Boot Sequence Initiated");
    platform.activate();
  }, []); // empty deps = runs once on mount

  // Renders nothing — purely side-effect
  return null;
}
