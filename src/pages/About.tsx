import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import SEO from '../components/seo/SEO';
import { useUIStore } from '../store/uiStore';

gsap.registerPlugin(ScrollTrigger);

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerContainerRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);
  const hanaViewerRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const { setHeaderVisible } = useUIStore();

  useEffect(() => {
    // Simulate loading time for immersive experience
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Defer 3D loading to prioritize initial page render
    const timer = setTimeout(() => {
      setShouldLoad3D(true);
    }, 500); // 500ms delay to let the main thread breathe
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!shouldLoad3D) return;

    // Load Hana Viewer Script
    const existingScript = document.querySelector('script[src="https://cdn.spline.design/@splinetool/hana-viewer@1.2.33/hana-viewer.js"]');
    
    if (!existingScript) {
      const script = document.createElement('script');
      script.type = 'module';
      script.src = 'https://cdn.spline.design/@splinetool/hana-viewer@1.2.33/hana-viewer.js';
      document.body.appendChild(script);
    }
  }, [shouldLoad3D]);

  useEffect(() => {
    const viewer = hanaViewerRef.current;
    
    // We can keep the viewer logic but remove the loading state dependency
    if (viewer) {
       // Just ensure it initializes if needed
    }
  }, []);

  useEffect(() => {
    if (!viewerContainerRef.current || sectionsRef.current.length === 0) return;

    const ctx = gsap.context(() => {
      // Viewer Parallax & Transformations
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      });

      // Intro Animation
      const introTl = gsap.timeline();

      // Hero Section Content Entrance (Immediate)
      const heroSection = containerRef.current?.querySelector('section:first-of-type');
      if (heroSection) {
        introTl.fromTo(heroSection,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" },
          0
        );
      }

      // 3D Rotation Entrance (Delayed)
      introTl.fromTo(viewerContainerRef.current, 
        {
          scale: 0.9, 
          opacity: 0,
          rotationX: 20,
          rotationY: -20,
          perspective: 1000
        },
        {
          scale: 1,
          opacity: 1,
          rotationX: 0,
          rotationY: 0,
          duration: 2,
          ease: "power3.out"
        },
        0.5 // Start 0.5s after text starts
      );

      // Scroll-triggered movements for the viewer container
      if (!isMobile) {
        // Uniform duration for each step to match scroll sections
        const stepDuration = 1;

        // Story 1 (Left Text) -> Viewer Right
        tl.to(viewerContainerRef.current, {
          x: "30%",
          scale: 1.1,
          duration: stepDuration,
          ease: "power1.inOut"
        });

        // Story 2 (Right Text) -> Viewer Left
        tl.to(viewerContainerRef.current, {
          x: "-30%",
          scale: 1.1,
          rotation: 5,
          duration: stepDuration,
          ease: "power1.inOut"
        });

        // Story 3 (Left Text) -> Viewer Right
        tl.to(viewerContainerRef.current, {
          x: "30%",
          scale: 1.1,
          rotation: -5,
          duration: stepDuration,
          ease: "power1.inOut"
        });

        // Story 4 (Right Text) -> Viewer Left
        tl.to(viewerContainerRef.current, {
          x: "-30%",
          scale: 1.1,
          rotation: 5,
          duration: stepDuration,
          ease: "power1.inOut"
        });

        // Story 5 (Center Text) -> Viewer Center Zoomed
        tl.to(viewerContainerRef.current, {
          x: "0%",
          scale: 1.5,
          rotation: 0,
          duration: stepDuration,
          ease: "power1.inOut"
        });
      }

      // Content Animations
      sectionsRef.current.forEach((section, index) => {
        if (!section) return;

        // Special behavior for the last section ("The Future")
        if (index === sectionsRef.current.length - 1) {
          ScrollTrigger.create({
            trigger: section,
            start: "top center",
            end: "bottom center",
            onEnter: () => setHeaderVisible(false),
            // Re-show header only when scrolling back UP past this section
            onLeaveBack: () => setHeaderVisible(true),
          });
        }

        gsap.fromTo(section, 
          { 
            opacity: 0, 
            y: 100,
            filter: "blur(10px)"
          },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top 40%",
              scrub: 0.5,
              toggleActions: "play none none reverse"
            }
          }
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, [isMobile, isLoading]);

  const addToRefs = (el: HTMLElement | null) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el);
    }
  };

  const stories = [
    {
      title: "The Genesis",
      content: "Like every great structure, it starts with a single line of code. My journey began with a curiosity for how the digital world operates, evolving into a passion for architecting complex systems.",
      alignment: "justify-start"
    },
    {
      title: "The Evolution",
      content: "From simple scripts to scalable applications, I've honed my craft across the full stack. Navigating through the constantly shifting landscape of technology, adapting and mastering new tools is my constant.",
      alignment: "justify-end"
    },
    {
      title: "The Vision",
      content: "It's not just about writing code; it's about solving problems and creating experiences. I believe in technology that empowers, connects, and inspires.",
      alignment: "justify-start"
    },
    {
      title: "The Craft",
      content: "Clean architecture, performance optimization, and intuitive UX are the pillars of my work. Every pixel and every byte serves a purpose.",
      alignment: "justify-end"
    },
    {
      title: "The Future",
      content: "The digital horizon is infinite. I am ready to build the next generation of web experiences, pushing the boundaries of what's possible in the browser.",
      alignment: "justify-center"
    }
  ];

  return (
    <main ref={containerRef} className="relative min-h-[500vh] bg-black text-white overflow-hidden">
      <SEO 
        title="About" 
        description="Architecting Digital Realities. Learn more about RC's journey, vision, and craft."
      />
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-cyan-500 font-mono text-sm tracking-widest"
              >
                INITIALIZING REALITY...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fixed 3D Viewer Background */}
      <div 
        ref={viewerContainerRef}
        className="fixed top-0 left-0 w-full h-screen z-0 flex items-center justify-center pointer-events-none"
        style={{ willChange: 'transform' }}
      >
        <div className="w-full h-full md:w-[80%] md:h-[80%] relative">
             {shouldLoad3D && (
               <hana-viewer 
                  ref={hanaViewerRef}
                  url="https://prod.spline.design/Wxv7soUu2zUna8Ib-AHu/scene.hanacode"
                  className="w-full h-full"
              />
             )}
            {/* Cover Spline Watermark */}
             <div className="absolute bottom-0 right-0 w-64 h-24 bg-black z-50 pointer-events-none" />
        </div>
      </div>

      {/* Scrollable Content Overlay */}
      <div className="relative z-10 w-full">
        {/* Hero Section */}
        <section className="relative h-screen flex flex-col items-start justify-center text-left px-6 md:px-20 opacity-0">
          <h1 className="text-5xl md:text-8xl font-bold mb-5 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">About RC</h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl">Architecting Digital Realities</p>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
             <div className="animate-bounce text-gray-500">Scroll to Explore</div>
          </div>
        </section>

        {/* Story Sections */}
        {stories.map((story, index) => (
          <section 
            key={index}
            className={`h-screen flex items-center px-6 md:px-20 ${story.alignment}`}
          >
            <div 
              ref={addToRefs}
              className="max-w-xl bg-black/40 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl transform transition-all hover:border-cyan-500/50"
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-cyan-300">
                {story.title}
              </h2>
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
                {story.content}
              </p>
            </div>
          </section>
        ))}

        {/* Final CTA */}
        <section className="h-[50vh] flex items-center justify-center bg-gradient-to-t from-black via-black/90 to-transparent">
          <div className="text-center">
            <h2 className="text-4xl font-bold mb-8">Ready to create something extraordinary?</h2>
            <a 
              href="/contact" 
              className="inline-block px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/30"
            >
              Get in Touch
            </a>
          </div>
        </section>
      </div>
      
      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[1] mix-blend-overlay opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </main>
  );
};

export default About;
