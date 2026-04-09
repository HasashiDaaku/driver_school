import { SystemModule } from "./SystemModule";

/**
 * SystemAssetModule — Leaf Module
 *
 * Handles background priming of heavy UI assets (3D models, JS chunks).
 * This module ensures that large files are pre-cached in the browser's 
 * memory before the user navigates to sections that require them.
 */
export class SystemAssetModule implements SystemModule {
  name = "System Asset Priming Module";

  activate(): void {
    if (typeof window === "undefined") return;

    /**
     * RESOURCE PRIMING: Warm the cache for the heavy 3D scene JS chunks.
     * We use a dynamic import to trigger the background download of the 
     * Three.js bundle and CarScene component code.
     */
    // @ts-ignore - dynamic import for preloading
    import("@/components/three/CarScene").catch(() => {});

    /**
     * HEAVY ASSET PRIMING: Start downloading the 22MB car mesh early.
     * We use a low-priority fetch to avoid competing with critical hydration JS.
     */
    fetch("/models/Volkswagen_T-Roc_fast.obj", { 
      // @ts-ignore - priority is a newer browser feature
      priority: "low" 
    }).catch(() => {});

    if (process.env.NODE_ENV === "development") {
      console.log(`[AssetModule] Triggered priming for CarScene & .obj mesh`);
    }
  }
}
