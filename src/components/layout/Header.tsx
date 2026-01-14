import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Terminal, Home, User, Code, Mail } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';

const Header: React.FC = () => {
  const location = useLocation();
  const { isHeaderVisible } = useUIStore();

  // Navigation items
  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Projects', path: '/portfolio', icon: Terminal },
    { name: 'Skills', path: '/skills', icon: Code },
    { name: 'About', path: '/about', icon: User },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <div 
      className="fixed top-0 left-0 right-0 z-[100] flex justify-center h-auto pointer-events-none"
    >
      {/* Header Content */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ 
          y: isHeaderVisible ? 0 : -100, 
          opacity: isHeaderVisible ? 1 : 0 
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative mt-4 mx-4 w-full max-w-4xl rounded-lg overflow-hidden border border-gray-800 bg-black/80 backdrop-blur-md shadow-2xl box-glow pointer-events-auto"
      >
        <div className="flex items-center justify-between px-4 py-3 bg-gray-900/50">
          
          {/* Left: Terminal Controls & Title */}
          <div className="flex items-center space-x-4">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50 hover:bg-red-500 transition-colors" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50 hover:bg-yellow-500 transition-colors" />
              <div className="w-3 h-3 rounded-full bg-green-500/50 hover:bg-green-500 transition-colors" />
            </div>
            <div className="hidden sm:flex items-center text-xs text-gray-400 font-mono">
              <span className="text-green-500 mr-2">➜</span>
              <span>rc@portfolio:~</span>
            </div>
          </div>

          {/* Right: Navigation */}
          <nav className="flex items-center space-x-1 sm:space-x-4">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => `
                    relative px-3 py-1.5 rounded-md text-sm font-mono transition-all duration-300 flex items-center gap-2 group
                    ${isActive 
                      ? 'text-primary bg-primary/10 shadow-[0_0_10px_rgba(255,20,147,0.3)]' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <Icon size={14} className="min-w-[14px]" />
                  <motion.span 
                    className="overflow-hidden whitespace-nowrap"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    whileHover={{ width: 'auto', opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <span className="pl-2">{item.name}</span>
                  </motion.span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-md bg-primary/10 border border-primary/20"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </motion.header>
    </div>
  );
};

export default Header;
