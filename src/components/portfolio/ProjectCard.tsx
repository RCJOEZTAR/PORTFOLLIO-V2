import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, ArrowRight, Github, Terminal } from 'lucide-react';
import { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse position state
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring animation for tilt
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  // Calculate rotation based on mouse position
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  // Dynamic shadow
  const shadowX = useTransform(mouseX, [-0.5, 0.5], [20, -20]);
  const shadowY = useTransform(mouseY, [-0.5, 0.5], [20, -20]);
  const shadowOpacity = useTransform(mouseY, [-0.5, 0.5], [0.2, 0.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    
    // Calculate normalized position (-0.5 to 0.5)
    const width = rect.width;
    const height = rect.height;
    
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    
    const xPct = (mouseXPos / width) - 0.5;
    const yPct = (mouseYPos / height) - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Determine theme styles
  const getThemeStyles = (id: string) => {
    switch (id) {
      case 'guns-lol':
        return {
          card: 'bg-[#18181b] text-white border-[#27272a]', // Zinc-900 bg, Zinc-800 border
          accent: 'bg-[#52525b] text-white hover:bg-[#3f3f46]', // Zinc-600 accent
          gradient: 'from-[#18181b] to-[#09090b]',
          visual: (
            <div className="absolute inset-0 bg-black overflow-hidden">
              <img 
                src="/assets/guns_banner_embed.png" 
                alt="Guns.lol Preview" 
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          )
        };
      case 'cinepulse-lol':
        return {
          card: 'bg-[#0f172a] text-blue-50 border-[#1e293b]', // Slate-900 bg, Slate-800 border
          accent: 'bg-blue-600 text-white hover:bg-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.5)]',
          gradient: 'from-[#0f172a] to-[#020617]',
          visual: (
            <div className="absolute inset-0 bg-black overflow-hidden">
              <img 
                src="/assets/cinepulse.png" 
                alt="Cinepulse.lol Preview" 
                className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
          )
        };
      case 'feathermc-com':
        return {
          card: 'bg-[#2e1065] text-purple-50 border-[#4c1d95]', // Deep purple bg
          accent: 'bg-[#7c3aed] text-white hover:bg-[#6d28d9] shadow-lg shadow-purple-900/50', // Violet-600 accent
          gradient: 'from-[#2e1065] to-[#1e1b4b]',
          visual: (
            <div className="absolute inset-0 overflow-hidden bg-[#f8fafc]">
              <img 
                src="/assets/feather.webp" 
                alt="Feathermc.com Preview" 
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          )
        };
      default:
        return {
          card: 'bg-gray-900 text-white border-gray-800',
          accent: 'bg-primary text-white hover:bg-pink-600',
          gradient: 'from-gray-800 to-gray-900',
          visual: <div className="bg-gray-800 w-full h-full" />
        };
    }
  };

  const theme = getThemeStyles(project.id);

  return (
    <motion.div
      ref={ref}
      style={{
        rotateX,
        rotateY,
        perspective: 1000,
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[500px] group cursor-pointer"
    >
      <motion.div
        style={{
          boxShadow: useTransform(
            shadowOpacity,
            (o) => `0px 20px 40px -10px rgba(0,0,0,${o})`
          ),
        }}
        className={`w-full h-full rounded-3xl overflow-hidden border transition-all duration-300 ${theme.card} relative z-10 flex flex-col`}
      >
        {/* Visual Header Area */}
        <div className="h-[55%] relative overflow-hidden border-b border-inherit">
          <motion.div
            className="w-full h-full"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {theme.visual}
          </motion.div>
          
          {/* Overlay Content on Hover */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        </div>

        {/* Content Body */}
        <div className="flex-1 p-8 flex flex-col justify-between relative bg-inherit">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
              <div className="flex space-x-2">
                {project.category === 'web' && <Terminal size={16} className="opacity-50" />}
              </div>
            </div>
            
            <p className="text-sm opacity-70 leading-relaxed mb-6 line-clamp-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.technologies.slice(0, 3).map((tech) => (
                <span 
                  key={tech} 
                  className="px-2 py-1 text-xs rounded-md border border-current opacity-40 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-inherit opacity-80">
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 ${theme.accent}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View Project</span>
              <ArrowRight size={16} />
            </motion.a>
            
            <motion.a
              href="#"
              className="p-2.5 rounded-full hover:bg-black/5 transition-colors opacity-60 hover:opacity-100"
              whileHover={{ rotate: 15 }}
            >
              <Github size={20} />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
