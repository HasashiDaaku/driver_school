# Divi Code Module Layouts

This directory contains standalone **Vanilla HTML, CSS, and JS** replicas of your Next.js components that you can paste directly into **Divi's Code Module**.

## 📁 Structure

*   `globals.css`: Contains the theme colors, gradients, and ambient glow animations. **Paste this into: Divi Theme Options -> Custom CSS**.
*   `navbar.html`: Absolute-positioned Transparent navbar with liquid mobile overlay menu fallback.
*   `hero.html`: Main Headline with floating gradient background glows.
*   `features.html`: Grid of dynamic high-offset feature content.
*   `how-it-works.html`: 3-step numbered timeline connecting grid.
*   `instructor-preview.html`: Card grids mapping instructors and pass rates.
*   `testimonials.html`: Scrolling marquee animation loop frame review lists.
*   `cta-banner.html`: Center box conversion frame banner framing actions.
*   `threejs-car.html`: Standalone ThreeJS Canvas renderer fallback with particles and procedural car shapes.
*   `footer.html`: Standalone Glass footer layouts with inline vector contact links setup lists.
*   `packages.html`: 3-tier pricing Grid framing tiers definitions correctly.
*   `instructors.html`: Expandable grid dynamic Instructor profiles template lists.
*   `booking-wizard.html`: Interactive Multi-step address-to-confirm booking Form layout container step toggles.

---

## 🚀 How to Use inside Divi

1.  **Add Global Styles**: 
    *   Open your WordPress Dashboard.
    *   Navigate to **Divi -> Theme Options**.
    *   Scroll to the bottom to **Custom CSS**.
    *   Copy the content of `globals.css` from this folder and paste it there.

2.  **Add any Component**:
    *   Open a Page inside **Divi Visual Builder**.
    *   Add a **New Section** (Fullwidth or Standard row).
    *   Insert a **Code Module**.
    *   Open any of the `.html` files in this folder (e.g., `hero.html`).
    *   **Copy the entire contents** inside the file and paste it into the Divi Code Module.
    *   Save accurately!

---

> [!NOTE] 
> Since Divi creates static page assets layout flows, interactive elements like **Booking flows** that rely on live endpoints must be managed with absolute backend targets headers. Sub-animations use pure Vanilla Javascript.
