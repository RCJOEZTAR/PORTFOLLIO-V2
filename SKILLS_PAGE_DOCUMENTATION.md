# Skills Page Documentation

## 1. Overview
The Skills page is designed as an immersive, scrollytelling experience that showcases the user's expertise in UI/UX Design, Web Development, and 3D Artistry. It leverages smooth scroll-driven animations, 3D elements, and interactive components to engage visitors.

## 2. Style Guide & Interactions

### Color Palette
- **UI/UX Design:** `#FF3366` (Pink/Red) - Represents creativity and passion.
- **Web Development:** `#00D1FF` (Cyan) - Represents logic, code, and technology.
- **3D Artistry:** `#FCD34D` (Amber/Gold) - Represents dimension and lighting.
- **Background:** Dark/Black with section-specific radial gradients for depth.

### Typography
- **Headings:** `font-bold` (Sans-serif) for impact.
- **Details:** `font-mono` for technical details and stats.
- **Body:** `text-gray-400` for readability against dark backgrounds.

### Animations (Framer Motion)
1.  **Entry Animations:**
    *   **Hero Text:** `y: 50 -> 0`, `opacity: 0 -> 1` (Duration: 1s).
    *   **Bounce Indicator:** Infinite bounce for "Scroll to explore".
2.  **Scroll Interactions (Scrollytelling):**
    *   **Sections:**
        *   Text slides in from left/right (`x: -50/50 -> 0`).
        *   Visuals slide in opposite direction.
        *   Opacity fades in/out based on scroll position (`0 -> 1 -> 0`).
        *   Parallax effect on visuals (`y` transform based on scroll progress).
    *   **Progress Bars:** Fill from `0%` to `value%` when in view (Duration: 1.5s, Ease: `easeOut`).
3.  **Micro-interactions:**
    *   **Hover:** Cards/Visuals may rotate or scale slightly.
    *   **Floating Elements:** Continuous floating animation (`y: [0, -20, 0]`) for icons.

### 3D Elements (@react-three/fiber)
- **Component:** `Floating3DObjects` (Memoized)
- **Behavior:**
    *   Auto-rotating orbit controls.
    *   Floating geometric shapes (Icosahedron, Octahedron, Torus) corresponding to the color palette.
    *   Wireframe materials for a technical/schematic look.
- **Optimizations:**
    *   `dpr={[1, 2]}`: Limits pixel ratio to 2x to prevent GPU overload on high-DPI screens.
    *   `<AdaptiveDpr />`: Dynamically adjusts resolution during heavy load.
    *   `React.memo`: Prevents unnecessary re-renders of the 3D scene.

## 3. Performance Optimization Report

### Strategy
1.  **Efficient Animation Library:** Used `framer-motion` which uses hardware-accelerated CSS transforms (`transform`, `opacity`) where possible, avoiding layout thrashing.
2.  **Scroll Management:** leveraged `useScroll` and `useTransform` hooks which are optimized for 60fps scroll-linked animations.
3.  **3D Optimization:**
    *   **DPR Scaling:** Capped at 2.0 to ensure performance on mobile/Retina displays.
    *   **Adaptive Rendering:** Implemented `AdaptiveDpr` to degrade quality gracefully if frame rate drops.
    *   **Memoization:** Wrapped the 3D component in `React.memo` to isolate it from parent state changes (like scroll progress).
    *   Used simple geometries (primitives) instead of heavy glTF models.
    *   `wireframe` materials are computationally cheap.
4.  **Component Structure:**
    *   Split into `SkillSection` to modularize and potentially lazy-load (though not implemented here for simplicity, the structure supports `React.lazy`).
5.  **Assets:**
    *   Used SVG icons (`lucide-react`) which are lightweight compared to raster images.
    *   CSS gradients instead of large image backgrounds.

### Metrics (Estimated)
-   **FPS:** Should maintain 60fps on modern devices due to transform-only animations.
-   **Bundle Size:** minimal impact; `three.js` is tree-shaken, `lucide-react` imports only used icons.

## 4. Implementation Details
-   **File:** `src/pages/Skills.tsx`
-   **Dependencies:** `framer-motion`, `lucide-react`, `@react-three/fiber`, `@react-three/drei`, `three`.
-   **Routing:** Accessible via `/skills`.

