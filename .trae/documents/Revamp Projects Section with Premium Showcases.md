# Update Projects Section with Premium Showcases

## 1. Create Project Card Component
- **File**: `src/components/portfolio/ProjectCard.tsx`
- **Features**:
  - **3D Tilt Effect**: Use `framer-motion` (`useMotionValue`, `useTransform`) to track mouse position and rotate the card (max 15-20 deg).
  - **Visual Themes**: Implement logic to apply distinct styles based on the project ID:
    - `guns-lol`: Monochrome, high contrast, minimalist.
    - `cinepulse`: Dark mode, film grain, neon accents.
    - `feathermc`: Pastel gradients, rounded UI, soft shadows.
  - **Hover Effects**: Scale up (1.03x), intensify shadow, reveal details.
  - **Interactive Button**: Custom "View Project" button matching the card's theme.

## 2. Implement Portfolio Page Structure
- **File**: `src/pages/Portfolio.tsx`
- **Data Integration**: Define the 3 premium projects (Guns.lol, Cinepulse.lol, Feathermc.com) with rich descriptions and mock data.
- **Layout**:
  - Responsive Grid: 1 column on mobile, 3 columns on large screens to give equal prominence.
  - Container: Ensure proper spacing and centering.
- **Animations**:
  - **Entrance**: Staggered fade-in + slide-up using `framer-motion` variants (150ms stagger).
  - **Scroll**: Connect to existing GSAP ScrollTrigger context for seamless integration with the page flow.

## 3. Performance & Quality Assurance
- **Optimization**:
  - Use `will-change: transform` for the tilt container.
  - Implement basic CSS-based "images" (geometric patterns/gradients) to avoid heavy asset loading initially, ensuring <100ms layout shift.
- **Responsiveness**: Ensure touch devices get a simplified interaction (no tilt, just tap).
- **Accessibility**: Proper `aria-labels` and focus states for keyboard navigation.

## 4. Execution Steps
1.  Create `src/components/portfolio` directory.
2.  Create `ProjectCard.tsx` with the tilt logic and theme variants.
3.  Update `Portfolio.tsx` to use the new component and data.
4.  Verify smooth transitions and responsive behavior.
