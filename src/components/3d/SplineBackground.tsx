import React, { useState } from 'react';
import { clsx } from 'clsx';

interface SplineBackgroundProps {
  className?: string;
}

export const SplineBackground: React.FC<SplineBackgroundProps> = ({ className }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  return (
    <div className={clsx("absolute inset-0 w-full h-full overflow-hidden", className)}>
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Fallback for error */}
      {hasError ? (
         <div className="absolute inset-0 flex items-center justify-center opacity-20">
            <div className="text-primary font-mono text-sm">3D Background Unavailable</div>
         </div>
      ) : (
        <div className="absolute inset-0 w-full h-full overflow-hidden">
            <iframe 
                src='https://my.spline.design/diamond3dcopycopy-IMPvQdXv56abEPrPxcZFZFVV-DkX/?background=transparent' 
                frameBorder='0' 
                width='100%' 
                height='100%'
                className={clsx(
                    "border-none transition-opacity duration-1000",
                    isLoading ? "opacity-0" : "opacity-100"
                )}
                title="3D Diamond Background"
                loading="lazy"
                onLoad={handleLoad}
                onError={handleError}
                style={{ 
                    pointerEvents: 'all', // Keep interactive
                    width: '120%',
                    height: '120%',
                    position: 'absolute',
                    top: '-10%',
                    left: '-10%'
                }} 
            ></iframe>
        </div>
      )}
    </div>
  );
};
