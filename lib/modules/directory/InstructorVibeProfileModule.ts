import { SystemModule } from "../SystemModule";

/**
 * InstructorVibeProfileModule — Leaf (Directory System)
 *
 * Feature 4: Instructor "Vibe" & Teaching Style Profiles
 * Surfaces instructor profiles enriched with teaching-style tags,
 * short video introductions, and smart matching filters.
 *
 * Dependencies:
 *   - lib/data/instructors.ts (instructor seed data)
 *   - store/instructorStore.ts (selectedInstructor, activeFilters)
 *   - components/instructors/* (InstructorCard, VideoModal, StyleTag)
 *
 * Real integration: Mux/Cloudinary for video streaming
 */
export class InstructorVibeProfileModule implements SystemModule {
  name = "Instructor Vibe Profiles";

  activate(): void {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `  ✅ [Module] ${this.name} — instructor profiles loaded (${new Date().toISOString()})`
      );
    }
  }
}
