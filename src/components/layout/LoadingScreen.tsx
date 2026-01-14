import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  minDuration?: number;
  waitFor?: boolean; // If true, waits until this becomes false before completing
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, minDuration = 2000, waitFor = false }) => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('');
  const [minDurationElapsed, setMinDurationElapsed] = useState(false);
  const fullText = 'RCJZTR';

  useEffect(() => {
    const intervalTime = 20; // Update every 20ms
    const steps = minDuration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(prev + increment, 100);
        
        // Sync text with progress
        // 0-100 mapped to 0-6 characters
        const charIndex = Math.floor((next / 100) * fullText.length);
        setText(fullText.slice(0, charIndex + 1));

        if (next >= 100) {
          clearInterval(timer);
          setMinDurationElapsed(true);
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [minDuration]);

  useEffect(() => {
    if (minDurationElapsed && !waitFor) {
       setTimeout(onComplete, 500); // Small delay before unmounting
    }
  }, [minDurationElapsed, waitFor, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background text-foreground"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="w-64 max-w-[80vw]">
        {/* Typing Text */}
        <div className="h-12 mb-4 text-center">
          <span className="text-4xl md:text-5xl font-bold font-mono tracking-widest text-primary">
            {text}
            <span className="animate-blink">_</span>
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-1 w-full bg-muted overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-primary"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          />
        </div>
        
        {/* Percentage */}
        <div className="mt-2 text-right text-xs font-mono text-muted-foreground">
          {Math.round(progress)}%
          {waitFor && minDurationElapsed && <span className="ml-2 animate-pulse">...</span>}
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
