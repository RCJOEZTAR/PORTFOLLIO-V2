import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from '../components/terminal';
import { VideoBackground } from '../components/layout/VideoBackground';
import { SplineBackground } from '../components/3d';
import LoadingScreen from '../components/layout/LoadingScreen';
import SEO from '../components/seo/SEO';
import { useUIStore } from '../store/uiStore';

const Landing: React.FC = () => {
  const { hasVisited, setHasVisited } = useUIStore();
  const [loading, setLoading] = useState(!hasVisited);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    if (!loading) {
      setHasVisited(true);
    }
  }, [loading, setHasVisited]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center p-4 overflow-hidden">
      <SEO />
      <AnimatePresence>
        {loading && (
          <LoadingScreen 
            onComplete={() => setLoading(false)} 
            minDuration={2000}
            waitFor={!videoLoaded} // Wait for video to load
          />
        )}
      </AnimatePresence>

      {/* Cinematic Video Background (Fixed at lowest level) */}
      <VideoBackground 
        onLoad={() => setVideoLoaded(true)} 
        className="z-0" 
      />

      {/* 3D Spline Layer (Transparent overlay) */}
      <SplineBackground className="z-[1]" />

      {!loading && (
        <>
          <motion.div 
            className="relative z-20 w-full max-w-4xl text-center mb-8 pointer-events-none"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tighter drop-shadow-2xl">
              RC<span className="text-primary">.</span>JZTR
            </h1>
            <motion.p 
              className="text-xl text-gray-200 mb-8 font-mono drop-shadow-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            >
              UI/UX Designer • Web Developer • 3D Artist
            </motion.p>
          </motion.div>

          <motion.div 
            className="relative z-30 w-full"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          >
            <Terminal />
          </motion.div>

          {/* SEO Content & Introduction */}
          <motion.div
            className="relative z-20 max-w-2xl text-center mt-12 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-light tracking-wide">
              Crafting immersive <strong className="text-gray-300 font-medium">3D Web Experiences</strong> and high-performance <strong className="text-gray-300 font-medium">React Applications</strong>. 
              As a Creative Technologist, I specialize in <span className="text-primary/80">Next.js</span>, <span className="text-primary/80">WebGL</span>, and <span className="text-primary/80">Interactive Design</span> to build the next generation of the web.
            </p>
          </motion.div>
        </>
      )}
    </main>
  );
};


export default Landing;
