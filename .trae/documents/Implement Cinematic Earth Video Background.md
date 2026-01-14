# Cinematic Earth Video Background Implementation Plan

I cannot generate new 4K video files (MP4/MOV) directly as I am a code-based AI. However, I can implement a high-performance **Video Background System** that fulfills your requirements for a smooth, lag-free cinematic experience on your website.

## 1. Create `VideoBackground` Component
I will build a dedicated, optimized component (`src/components/layout/VideoBackground.tsx`) to handle high-fidelity video playback.
*   **Features:**
    *   **Optimization:** usage of `preload="auto"`, `playsInline`, `muted`, and `loop` attributes to ensure 60fps playback without browser restrictions.
    *   **Styling:** Full-screen cover mode (`object-fit: cover`) with a subtle overlay to ensure text readability.
    *   **Responsiveness:** Support for mobile vs. desktop video sources if needed.
    *   **Fallbacks:** A high-quality static image poster while the video buffers.

## 2. Asset Integration
Since I cannot generate the video file, I will configure the component to point to a local file path (`/assets/earth-cinematic.mp4`).
*   **Action:** You will need to place your preferred 4K 60fps video file (sourced from a stock site or renderer) into the `public/assets/` folder.
*   **Placeholder:** I will include a high-quality NASA Earth video URL as a temporary placeholder so you can see the effect immediately.

## 3. Integration with Landing Page
I will update `src/pages/Landing.tsx` to:
*   Replace the current `MatrixBackground` and `SplineBackground` with the new `VideoBackground`.
*   Connect the video loading state to your new **Loading Screen**, ensuring the site doesn't reveal until the video is ready to play.

## 4. Performance Tuning
*   **Hardware Acceleration:** Apply `will-change: transform` to the video container.
*   **Z-Index Management:** Place the video on the lowest layer (`z-0`) to ensure 3D elements (if kept) or text float above it seamlessly.

This approach guarantees the "SMOOTH as possible" performance you requested while giving you the flexibility to use any professional-grade video file you choose.