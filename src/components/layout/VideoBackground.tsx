import React, { useRef, useEffect, useState } from 'react';
import { clsx } from 'clsx';

interface VideoBackgroundProps {
  onLoad?: () => void;
  className?: string;
}

export const VideoBackground: React.FC<VideoBackgroundProps> = ({ onLoad, className }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(e => {
        console.error("Video play failed:", e);
      });

      if (video.readyState >= 3) {
        onLoad?.();
      }
    }

    const timeout = setTimeout(() => {
      onLoad?.();
    }, 5000);

    return () => clearTimeout(timeout);
  }, [onLoad]);

  const handleSourceError = (e: React.SyntheticEvent<HTMLSourceElement, Event>) => {
    const source = e.currentTarget;
    console.error(`Error loading video source: ${source.src}`);
  };

  const handleVideoError = () => {
    console.error("All video sources failed to load");
    setHasError(true);
    onLoad?.();
  };

  if (hasError) return null;

  return (
    <div className={clsx("absolute inset-0 w-full h-full overflow-hidden bg-black", className)}>
      {/* Cinematic Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-10 pointer-events-none" />
      
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlayThrough={onLoad}
        onLoadedData={onLoad}
        onError={handleVideoError}
        className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover will-change-transform"
        poster="/assets/earth_poster.jpg"
      >
        <source 
          src="/assets/earth-cinematic.mp4" 
          type="video/mp4" 
          onError={handleSourceError}
        />
        {/* Fallback for external video if local fails */}
        <source 
          src="https://images-assets.nasa.gov/video/Earth_Rotating/Earth_Rotating~orig.mp4" 
          type="video/mp4" 
          onError={handleSourceError}
        />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};
