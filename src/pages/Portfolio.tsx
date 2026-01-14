import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from '../components/portfolio/ProjectCard';
import SEO from '../components/seo/SEO';
import { Project } from '../types';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS: Project[] = [
  {
    id: 'guns-lol',
    title: 'Guns.lol',
    category: 'web',
    description: 'A minimalist, high-performance link-in-bio platform designed for digital creators. Features a monochrome aesthetic, custom domain support, and advanced analytics integration.',
    thumbnail: '', // Handled by CSS mockups
    images: [],
    technologies: ['Next.js', 'Tailwind', 'PostgreSQL', 'Vercel'],
    link: 'https://guns.lol',
    featured: true
  },
  {
    id: 'cinepulse-lol',
    title: 'Cinepulse.lol',
    category: 'web',
    description: 'Immersive streaming discovery interface with a dark, cinematic UI. Implements real-time filtering, adaptive video players, and social watching features with a neon-noir design language.',
    thumbnail: '',
    images: [],
    technologies: ['React', 'Framer Motion', 'TMDB API', 'Node.js'],
    link: 'https://cinepulse.lol',
    featured: true
  },
  {
    id: 'feathermc-com',
    title: 'Feathermc.com',
    category: 'web',
    description: 'Vibrant community hub for a Minecraft server network. Showcases server status, player stats, and store integration using a playful, pastel-infused design system with depth and motion.',
    thumbnail: '',
    images: [],
    technologies: ['Vue.js', 'Three.js', 'Stripe API', 'Socket.io'],
    link: 'https://feathermc.com',
    featured: true
  }
];

const Portfolio: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 80%",
        end: "bottom 20%",
        onEnter: () => {
          gsap.to(".project-card", {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out"
          });
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={containerRef} className="container mx-auto py-24 px-6 min-h-screen">
      <SEO 
        title="Portfolio" 
        description="A curation of bespoke digital experiences, engineered for performance and designed for impact."
        image="/assets/guns_banner_embed.png"
      />
      <div className="text-center mb-20 space-y-4">
        <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-mono text-gray-400 mb-4">
          SELECTED WORKS 2024-2025
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
          Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Showcase</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          A curation of bespoke digital experiences, engineered for performance and designed for impact.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      
      {/* Background Ambience */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px]" />
      </div>
    </main>
  );
};

export default Portfolio;
