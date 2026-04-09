/**
 * lib/modules/SystemLogger.ts — Platform Observability
 * 
 * Centralized logging and error telemetry for the Apex Drive platform.
 * Captures non-fatal runtime issues and provides a clean diagnostic trail.
 */

class SystemLogger {
  private static instance: SystemLogger;
  private readonly prefix = "[ApexDrive]";

  private constructor() {
    if (typeof window !== "undefined") {
      this.initGlobalListeners();
    }
  }

  public static getInstance(): SystemLogger {
    if (!SystemLogger.instance) {
      SystemLogger.instance = new SystemLogger();
    }
    return SystemLogger.instance;
  }

  private initGlobalListeners() {
    window.addEventListener("error", (event) => {
      this.error("Runtime Exception Captured", {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
      });
    });

    window.addEventListener("unhandledrejection", (event) => {
      this.error("Unhandled Promise Rejection", {
        reason: event.reason,
      });
    });
  }

  public log(message: string, ...args: any[]) {
    console.log(`%c${this.prefix} %c${message}`, "color: #F5A623; font-weight: bold;", "color: inherit;", ...args);
  }

  public warn(message: string, ...args: any[]) {
    console.warn(`${this.prefix} WARNING: ${message}`, ...args);
  }

  public error(message: string, ...args: any[]) {
    console.error(`${this.prefix} CRITICAL ERROR: ${message}`, ...args);
  }

  public trace(moduleName: string, action: string, data?: any) {
    // High-volume tracing for debugging state transitions
    if (process.env.NODE_ENV === "development") {
      console.debug(`${this.prefix} [${moduleName}] > ${action}`, data || "");
    }
  }
}

export const logger = SystemLogger.getInstance();
