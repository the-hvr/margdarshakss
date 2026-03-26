import { Moon, Sun, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';


export default function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) return savedTheme === 'dark';
      return true;
    }
    return true;
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Apply theme to document
  useEffect(() => {
    const root = window.document.documentElement;

    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Close menu on resize (desktop view)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <>
      <nav className="fixed top-0 w-full rounded-b-[2rem] md:rounded-b-[3rem] bg-surface-container-highest/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] z-[100] flex justify-between items-center px-6 md:px-10 py-5 md:py-6 max-w-full bg-gradient-to-b from-surface-container-low to-transparent border-b border-white/5">

        {/* Logo */}
        <div className="flex flex-col items-center group cursor-pointer z-[110]">
          <div className="flex items-center leading-none">
            <span className="text-red-600 font-black text-xl md:text-2xl tracking-tighter">MARG</span>
            <span className="text-yellow-400 font-black text-xl md:text-2xl tracking-tighter drop-shadow-[0_0_10px_rgba(250,204,21,0.4)]">DARSHAK</span>
          </div>
          <div className="flex items-center w-full gap-2 -mt-1 px-1">
            <div className="h-[1px] bg-on-surface/30 flex-grow"></div>
            <span className="text-on-surface/60 text-[7px] md:text-[9px] font-bold tracking-[0.2em] whitespace-nowrap">SHIKSHAN SANSTHAN</span>
            <div className="h-[1px] bg-on-surface/30 flex-grow"></div>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-10 font-label text-xs tracking-widest uppercase">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-on-surface/70 transition-all duration-300 hover:text-accent-yellow relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent-yellow transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Theme Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle Theme"
            className="p-2 text-on-surface/70 hover:text-accent-yellow transition-colors hover:bg-surface-container-high rounded-full"
          >
            {isDark ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* App Download Button (Desktop) */}
          <motion.a
            href="https://play.google.com/store/apps/details?id=co.varys.shacc"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 0.95 }}
            whileTap={{ scale: 0.9 }}
            className="hidden md:inline-flex bg-primary-container text-on-primary px-8 py-3 rounded-full font-label font-bold text-xs uppercase tracking-widest neon-glow-primary items-center justify-center text-center shadow-lg"
          >
            Download App
          </motion.a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={isMenuOpen}
            className="md:hidden z-[110] p-2 text-on-surface/70 hover:text-accent-yellow transition-colors"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay & Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] md:hidden"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] max-w-sm bg-surface-container-highest shadow-2xl z-[100] md:hidden flex flex-col p-8 pt-32 gap-8"
            >
              <div className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    whileHover={{ x: 10 }}
                    className="text-on-surface font-label text-lg font-bold tracking-widest uppercase border-b border-on-surface/5 pb-4 hover:text-accent-yellow transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <div className="mt-auto flex flex-col gap-6">
                <motion.a
                  href="https://play.google.com/store/apps/details?id=co.varys.shacc"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-container text-on-primary w-full py-4 rounded-2xl font-label font-bold text-center uppercase tracking-widest text-sm shadow-xl"
                >
                  Download App
                </motion.a>
                <div className="text-center text-on-surface/40 text-[10px] tracking-[0.2em] font-bold">
                  MARGDARSHAK SHIKSHAN SANSTHAN
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}