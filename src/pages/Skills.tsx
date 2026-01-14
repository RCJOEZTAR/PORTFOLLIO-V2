import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { 
  Palette, 
  Layout, 
  Figma, 
  PenTool, 
  Code, 
  Terminal as TerminalIcon, 
  Database, 
  Server, 
  Box, 
  Layers, 
  Cpu, 
  Globe 
} from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Float, OrbitControls, PerspectiveCamera, AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import SEO from '../components/seo/SEO';

// --- Types ---
interface SkillItem {
  name: string;
  level: number; // 0-100
  icon?: React.ElementType;
}

interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  skills: SkillItem[];
  color: string;
}

// --- Data ---
const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Crafting intuitive, user-centric interfaces that blend aesthetics with functionality. I focus on creating seamless experiences that delight users while solving complex problems.',
    icon: Palette,
    color: '#FF3366', // Pink/Red
    skills: [
      { name: 'Figma', level: 95, icon: Figma },
      { name: 'Prototyping', level: 90, icon: Layout },
      { name: 'Wireframing', level: 85, icon: PenTool },
      { name: 'User Research', level: 80, icon: Globe },
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Building robust, scalable, and high-performance web applications using modern technologies. From frontend interactivity to backend logic, I ensure code quality and efficiency.',
    icon: Code,
    color: '#00D1FF', // Cyan
    skills: [
      { name: 'React / Next.js', level: 95, icon: Code },
      { name: 'TypeScript', level: 90, icon: TerminalIcon },
      { name: 'Node.js', level: 85, icon: Server },
      { name: 'Tailwind CSS', level: 95, icon: Layout },
      { name: 'PostgreSQL', level: 80, icon: Database },
    ],
  },
  {
    id: '3d-art',
    title: '3D Artistry',
    description: 'Bringing ideas to life in the third dimension. I create immersive environments, detailed models, and interactive web experiences using WebGL and standard industry tools.',
    icon: Box,
    color: '#FCD34D', // Amber/Gold
    skills: [
      { name: 'Three.js / R3F', level: 85, icon: Box },
      { name: 'Blender', level: 80, icon: Layers },
      { name: 'Spline', level: 90, icon: Cpu },
      { name: 'GLSL Shaders', level: 70, icon: Palette },
    ],
  },
];

// --- Components ---

// 3D Visual Component (Optimized)
const Floating3DObjects = React.memo(() => {
  const meshRef1 = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);
  const meshRef3 = useRef<THREE.Mesh>(null);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <mesh ref={meshRef1} position={[-1.5, 0.5, 0]}>
          <icosahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#FF3366" wireframe />
        </mesh>
      </Float>

      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh ref={meshRef2} position={[1.5, -0.5, 0]}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial color="#00D1FF" wireframe />
        </mesh>
      </Float>

      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={2}>
        <mesh ref={meshRef3} position={[0, 1.5, -1]}>
          <torusGeometry args={[0.6, 0.2, 16, 100]} />
          <meshStandardMaterial color="#FCD34D" wireframe />
        </mesh>
      </Float>
    </>
  );
});

const ProgressBar: React.FC<{ value: number; color: string; delay?: number }> = ({ value, color, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="h-4 w-full bg-gray-800 rounded-full overflow-hidden relative">
      <motion.div
        className="h-full rounded-full absolute top-0 left-0"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={isInView ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: 1.5, ease: "easeOut", delay }}
      />
    </div>
  );
};

// --- Sections ---

const SkillSection: React.FC<{ 
  category: SkillCategory; 
  index: number; 
  children?: React.ReactNode 
}> = ({ category, index, children }) => {
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="min-h-screen flex items-center py-20 relative overflow-hidden">
      <div className="container mx-auto px-4 z-10">
        <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-20`}>
          
          {/* Text Content */}
          <motion.div 
            style={{ opacity, x: isEven ? -50 : 50 }}
            whileInView={{ x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-gray-900/50 border border-gray-800 backdrop-blur-sm">
                <category.icon className="w-8 h-8" style={{ color: category.color }} />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-mono tracking-tight text-white">
                {category.title}
              </h2>
            </div>
            
            <p className="text-lg text-gray-400 leading-relaxed max-w-xl">
              {category.description}
            </p>

            <div className="space-y-6 mt-8">
              {category.skills.map((skill, i) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-center text-sm font-mono">
                    <span className="flex items-center gap-2 text-gray-300">
                      {skill.icon && <skill.icon size={16} className="text-gray-500" />}
                      {skill.name}
                    </span>
                    <span style={{ color: category.color }}>{skill.level}%</span>
                  </div>
                  <ProgressBar value={skill.level} color={category.color} delay={i * 0.1} />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Content */}
          <motion.div 
            style={{ y, opacity }}
            className="flex-1 w-full flex justify-center items-center min-h-[400px]"
          >
             {children ? children : (
               <div className="relative w-full aspect-square max-w-md">
                  {/* Default Placeholder if no children */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black rounded-3xl border border-gray-800 flex items-center justify-center overflow-hidden">
                    <category.icon size={120} className="text-gray-800 opacity-50" />
                  </div>
               </div>
             )}
          </motion.div>

        </div>
      </div>
      
      {/* Background Accent */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] -z-10 pointer-events-none opacity-20"
        style={{ 
          background: `radial-gradient(circle at ${isEven ? '70%' : '30%'} 50%, ${category.color} 0%, transparent 60%)`,
          filter: 'blur(100px)'
        }} 
      />
    </section>
  );
};

const Skills: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="relative min-h-screen bg-transparent">
      <SEO 
        title="Skills & Arsenal" 
        description="A multidisciplinary approach to digital creation, blending design, code, and dimension."
      />
      {/* Global Scroll Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 max-w-4xl"
        >
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block mb-4 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-sm"
          >
            Capabilities & Tech Stack
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-glow">
            My Arsenal
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A multidisciplinary approach to digital creation, blending design, code, and dimension to build immersive experiences.
          </p>
        </motion.div>

        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 animate-bounce"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-sm font-mono">Scroll to explore</span>
        </motion.div>
      </section>

      {/* Skills Sections */}
      <div className="relative">
        
        {/* UI/UX Section Visual */}
        <SkillSection category={SKILL_CATEGORIES[0]} index={0}>
          <div className="relative w-full max-w-md aspect-square">
            <div className="absolute inset-0 bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-800 p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
               {/* Mock UI Interface */}
               <div className="h-full flex flex-col space-y-4">
                  <div className="flex items-center space-x-2 border-b border-gray-800 pb-4">
                     <div className="w-3 h-3 rounded-full bg-red-500/50" />
                     <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                     <div className="w-3 h-3 rounded-full bg-green-500/50" />
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-4">
                     <div className="bg-gray-800/50 rounded-lg h-32 animate-pulse" />
                     <div className="bg-gray-800/50 rounded-lg h-32 animate-pulse delay-100" />
                     <div className="col-span-2 bg-gray-800/50 rounded-lg h-24 animate-pulse delay-200" />
                  </div>
               </div>
            </div>
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 bg-black border border-gray-700 p-4 rounded-xl shadow-xl z-20"
            >
              <Figma className="text-[#FF3366]" size={40} />
            </motion.div>
          </div>
        </SkillSection>

        {/* Web Dev Section Visual */}
        <SkillSection category={SKILL_CATEGORIES[1]} index={1}>
           <div className="relative w-full max-w-lg">
              <div className="bg-black/90 rounded-lg border border-gray-800 overflow-hidden font-mono text-sm shadow-2xl">
                <div className="flex items-center px-4 py-2 bg-gray-900 border-b border-gray-800">
                  <span className="text-xs text-gray-500">skills.tsx</span>
                </div>
                <div className="p-6 space-y-2 text-gray-300">
                   <div className="flex">
                     <span className="text-purple-400 mr-2">const</span>
                     <span className="text-blue-400 mr-2">Developer</span>
                     <span className="text-gray-400">=</span>
                     <span className="text-yellow-300 ml-2">{`{`}</span>
                   </div>
                   <div className="pl-4">
                     <span className="text-blue-300">stack:</span>
                     <span className="text-yellow-300 ml-2">['React', 'Node', 'TS'],</span>
                   </div>
                   <div className="pl-4">
                     <span className="text-blue-300">passion:</span>
                     <span className="text-green-400 ml-2">true,</span>
                   </div>
                   <div className="pl-4">
                     <span className="text-blue-300">shipCode:</span>
                     <span className="text-purple-400 ml-2">() =&gt;</span>
                     <span className="text-yellow-300 ml-2">{`{`}</span>
                   </div>
                   <div className="pl-8">
                      <span className="text-gray-400">// Building the future</span>
                   </div>
                   <div className="pl-8">
                      <span className="text-blue-400">return</span>
                      <span className="text-green-300 ml-2">"High Impact"</span>
                   </div>
                   <div className="pl-4">
                      <span className="text-yellow-300">{'}'}</span>
                   </div>
                   <div>
                      <span className="text-yellow-300">{'}'}</span>
                   </div>
                </div>
              </div>
              
              <motion.div 
                 className="absolute -bottom-6 -left-6 bg-gray-900 border border-gray-700 p-3 rounded-lg flex items-center gap-3 z-10"
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 transition={{ delay: 0.5 }}
              >
                 <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                 <span className="text-xs font-mono text-green-500">Compiling... Done in 0.4s</span>
              </motion.div>
           </div>
        </SkillSection>

        {/* 3D Artistry Section Visual */}
        <SkillSection category={SKILL_CATEGORIES[2]} index={2}>
           <div className="w-full h-[400px] md:h-[500px] relative">
              <div className="absolute inset-0 rounded-3xl overflow-hidden border border-gray-800 bg-black/20">
                <Canvas dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
                  <AdaptiveDpr pixelated />
                  <Floating3DObjects />
                </Canvas>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-center pointer-events-none z-10">
                 <span className="text-xs text-gray-500 font-mono">Interactive 3D Canvas</span>
              </div>
           </div>
        </SkillSection>

      </div>
      
      {/* Footer Call to Action */}
      <section className="h-[50vh] flex flex-col items-center justify-center relative">
        <div className="text-center z-10">
          <h2 className="text-3xl font-bold mb-6">Ready to build something amazing?</h2>
          <motion.a 
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-primary text-black px-8 py-3 rounded-full font-bold text-lg hover:bg-primary/90 transition-colors"
          >
            Let's Collaborate
          </motion.a>
        </div>
      </section>

    </main>
  );
};

export default Skills;
