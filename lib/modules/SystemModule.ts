/**
 * SystemModule — The Composite Pattern interface
 *
 * Every feature (Leaf) and feature-group (Composite) in Apex Drive Academy
 * must implement this interface. The platform calls activate() on the root
 * composite, which recursively activates all sub-modules.
 */
export interface SystemModule {
  /** Human-readable name of this module or composite. */
  name: string;

  /**
   * Boots up this module. For Composites, this recursively calls
   * activate() on all child modules. For Leaves, this initializes
   * the feature (logging, event listeners, preloading data).
   */
  activate(): void;
}

/**
 * FeatureSubsystem — Reusable Composite implementation.
 *
 * Groups multiple SystemModules together. When activate() is called,
 * it triggers activate() on every child module in registration order.
 */
export class FeatureSubsystem implements SystemModule {
  name: string;
  private modules: SystemModule[] = [];
  private isActivated = false;

  constructor(name: string) {
    this.name = name;
  }

  addModule(module: SystemModule): void {
    this.modules.push(module);
  }

  activate(): void {
    if (this.isActivated) return;
    this.isActivated = true;

    console.log("%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", "color: #3b82f6; font-weight: bold;");
    console.log("%c🏁 Apex Drive Academy — Platform Boot", "color: #ffffff; font-weight: 900; font-size: 14px;");
    console.log("%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━", "color: #3b82f6; font-weight: bold;");

    // Tactical console hygiene for production-ready logs
    if (typeof window !== "undefined") {
      const originalWarn = console.warn;
      console.warn = (...args) => {
        const msg = args[0]?.toString() || "";
        // Suppress known third-party noise that is outside our architecture's control
        if (msg.includes("THREE.Clock")) return;
        if (msg.includes("non-static position")) return;
        if (msg.includes("X4122")) return; // Suppress shader precision warnings in dev/production

        originalWarn(...args);
      };
    }

    const isDev = process.env.NODE_ENV === "development";
    const hasPerf = typeof performance !== "undefined";

    if (isDev) {
      console.group(`🚀 [Subsystem] ${this.name}`);
    }

    if (hasPerf) {
      performance.mark(`subsystem-start-${this.name}`);
    }

    for (const module of this.modules) {
      try {
        const moduleMarkStart = `module-start-${module.name}`;
        const moduleMarkEnd = `module-end-${module.name}`;

        if (hasPerf) performance.mark(moduleMarkStart);

        if (isDev) {
          const start = performance.now();
          module.activate();
          const end = performance.now();
          console.log(`  [Module] ${module.name} activated in ${(end - start).toFixed(3)}ms`);
        } else {
          /**
           * PERFORMANCE OPTIMIZATION: Boot non-critical subsystems asynchronously.
           * This yields the main thread back to the browser for UI hydration (LCP)
           * before spinning up background business logic and mock engines.
           */
          if (typeof window !== "undefined") {
            setTimeout(() => module.activate(), 0);
          } else {
            module.activate();
          }
        }

        if (hasPerf) {
          performance.mark(moduleMarkEnd);
          performance.measure(
            `🚀 [Module] ${module.name}`,
            moduleMarkStart,
            moduleMarkEnd
          );
        }
      } catch (error) {
        // Failure Isolation: Prevent one module from crashing the entire boot sequence
        console.error(`❌ [Platform] Activation failed for ${module.name}:`, error);
      }
    }

    if (hasPerf) {
      performance.mark(`subsystem-end-${this.name}`);
      performance.measure(
        `🏁 [Subsystem] ${this.name} Total Boot`,
        `subsystem-start-${this.name}`,
        `subsystem-end-${this.name}`
      );
    }

    if (isDev) {
      console.groupEnd();
    }
  }
}
