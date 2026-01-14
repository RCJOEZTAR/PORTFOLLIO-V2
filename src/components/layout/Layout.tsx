import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LenisProvider, useLenis } from '../../hooks/useLenis';
import WaveBackground from './WaveBackground';
import Header from './Header';

const LayoutContent: React.FC = () => {
  const { lenis } = useLenis();
  const { pathname, hash } = useLocation();

  // Scroll to top on route change (if no hash)
  useEffect(() => {
    if (lenis && !hash) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [pathname, hash, lenis]);

  // Handle Hash Scroll on initial load or hash change
  useEffect(() => {
    if (hash && lenis) {
      const id = hash.replace('#', '');
      // Small delay to ensure content is ready
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          lenis.scrollTo(element, { offset: 0 });
        }
      }, 100);
    }
  }, [hash, lenis]);

  // Intercept anchor clicks for smooth scrolling
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');

      if (anchor && anchor.hash && anchor.origin === window.location.origin) {
        // Check if it's a link to the current page
        if (anchor.pathname === window.location.pathname) {
          e.preventDefault();
          const id = anchor.hash.replace('#', '');
          const element = document.getElementById(id);
          
          if (element && lenis) {
            window.history.pushState(null, '', anchor.hash);
            lenis.scrollTo(element);
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, [lenis]);

  return (
    <div className="min-h-screen text-foreground font-mono selection:bg-primary selection:text-white relative">
      <Header />
      <WaveBackground />
      
      {/* Main Content */}
      <main className="relative z-10 w-full min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

const Layout: React.FC = () => {
  return (
    <LenisProvider>
      <LayoutContent />
    </LenisProvider>
  );
};

export default Layout;
