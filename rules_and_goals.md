# Infinity Education - Project Rules and Goals

## Project Goals
1.  **Primary Objective**: Provide seamless access to comprehensive study materials for students of Class 8-10.
2.  **Immediate Focus**: NCERT PDFs for Class 10 (Scalable to other resources like notes, videos, etc.).
3.  **User Experience**: "Wow" design, extremely premium, mobile-first, simple for non-tech users.
4.  **Performance**: Static site generation for easy hosting and fast loading.

## Design Guidelines
-   **Aesthetics**: 
    -   Vibrant, harmonious color palettes (HSL variables).
    -   Glassmorphism, dark/light mode support.
    -   Smooth micro-animations and transitions.
-   **Mobile-First**: All layouts must be optimized for vertical scrolling and touch interactions.
-   **Styling Strategy**: 
    -   **Tailwind CSS**: Use for layout and utility classes.
    -   **CSS Variables**: ALL colors and fonts must be defined as standard CSS variables (in `globals.css`) and referenced in Tailwind config. DO NOT hardcode hex/rgb values in Tailwind classes.

## Technical Stack & Rules
-   **Framework**: Next.js (App Router).
-   **Language**: TypeScript.
-   **Styling**: Tailwind CSS + CSS Variables.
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
