import { FeatureSubsystem, SystemModule } from "./SystemModule";
import { DynamicTravelTimeModule } from "./booking/DynamicTravelTimeModule";
import { CancellationWaitlistModule } from "./booking/CancellationWaitlistModule";
import { StateRubricTrackerModule } from "./progress/StateRubricTrackerModule";
import { TheorySyncModule } from "./progress/TheorySyncModule";
import { SplitPaymentModule } from "./financial/SplitPaymentModule";
import { InstructorVibeProfileModule } from "./directory/InstructorVibeProfileModule";
import { SystemAssetModule } from "./SystemAssetModule";

/**
 * DriverSchoolPlatform — Root Composite
 *
 * Assembles all 4 subsystems and 6 feature modules into a single tree.
 * Call platform.activate() once (in app/layout.tsx on mount) to boot
 * the entire application feature set. In development, this logs the
 * full composite tree to the browser console.
 *
 * Architecture:
 *   DriverSchoolPlatform (Root)
 *   ├── BookingSystemComposite
 *   │   ├── DynamicTravelTimeModule     (Feature 1)
 *   │   └── CancellationWaitlistModule  (Feature 6)
 *   ├── StudentProgressComposite
 *   │   ├── StateRubricTrackerModule    (Feature 2)
 *   │   └── TheorySyncModule            (Feature 5)
 *   ├── FinancialSystemComposite
 *   │   └── SplitPaymentModule          (Feature 3)
 *   └── DirectorySystemComposite
 *       └── InstructorVibeProfileModule (Feature 4)
 */
export class DriverSchoolPlatform implements SystemModule {
  name = "Apex Drive Academy — Main Platform";
  private root: FeatureSubsystem;
  private isActivated = false;

  constructor() {
    // Booking Engine
    const bookingSystem = new FeatureSubsystem("Booking Engine");
    bookingSystem.addModule(new DynamicTravelTimeModule());
    bookingSystem.addModule(new CancellationWaitlistModule());

    // Learning & Progress Engine
    const learningSystem = new FeatureSubsystem("Learning & Progress Engine");
    learningSystem.addModule(new StateRubricTrackerModule());
    learningSystem.addModule(new TheorySyncModule());

    // Financial System
    const financialSystem = new FeatureSubsystem("Financial System");
    financialSystem.addModule(new SplitPaymentModule());

    // Directory System
    const directorySystem = new FeatureSubsystem("Directory System");
    directorySystem.addModule(new InstructorVibeProfileModule());

    // Root
    this.root = new FeatureSubsystem(this.name);
    this.root.addModule(new SystemAssetModule()); // Global priming
    this.root.addModule(bookingSystem);
    this.root.addModule(learningSystem);
    this.root.addModule(financialSystem);
    this.root.addModule(directorySystem);
  }

  activate(): void {
    if (this.isActivated) return;
    this.isActivated = true;

    if (process.env.NODE_ENV === "development") {
      console.log("━".repeat(50));
      console.log("🏁 Apex Drive Academy — Platform Boot");
      console.log("━".repeat(50));
    }
    this.root.activate();
    if (process.env.NODE_ENV === "development") {
      console.log("━".repeat(50));
      console.log("✅ All systems active.");
      console.log("━".repeat(50));
    }
  }
}

/** Singleton instance used throughout the app. */
export const platform = new DriverSchoolPlatform();
