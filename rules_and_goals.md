# Infinity Education - Project Rules and Goals

## Project Goals
1.  **Primary Objective**: Provide seamless access to study materials (NCERT PDFs) for students of Class 8-10 (Starting with Class 10).
2.  **User Experience**: "Wow" design, extremely premium, mobile-first, simple for non-tech users.
3.  **Performance**: Static site generation for easy hosting (Cloudflare/Vercel) and fast loading via QR codes.

## Design Guidelines
-   **Aesthetics**: 
    -   Vibrant, harmonious color palettes (HSL variables).
    -   Glassmorphism, dark/light mode support (via variables).
    -   Smooth micro-animations and transitions.
    -   Modern typography (Inter/Outfit).
-   **Mobile-First**: All layouts must be optimized for vertical scrolling and touch interactions.
-   **No Hardcoding**: Use CSS variables for all colors, spacing, and fonts to ensure themeability.

## Technical Stack & Rules
-   **Framework**: Next.js (App Router).
-   **Language**: TypeScript.
-   **Styling**: Vanilla CSS with CSS Variables (No Tailwind).
-   **Structure**:
    -   `src/app`: Routes.
    -   `src/components`: Reusable UI components.
    -   `src/styles`: Global styles and animations.
-   **Deployment**: Static Export (`output: 'export'`).

## Roadmap
1.  Setup Design System (Variables, Typography, Global CSS).
2.  Build Home Page (Visual impact, Navigation).
3.  Build Class/Subject Selection Flow.
4.  Build Chapter/PDF Viewer Interface.
