import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Fonctionnalités', href: '#features' },
  { label: 'Actualités', href: '#news' },
  { label: 'Témoignages', href: '#testimonials' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(10, 22, 40, 0.95)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,174,239,0.1)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.a
            href="#hero"
            className="flex items-center gap-2 no-underline"
            whileHover={{ scale: 1.05 }}
          >
            <div
              className="w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center font-extrabold text-white text-base md:text-lg"
              style={{ background: 'linear-gradient(135deg, #00AEEF, #40E0D0)' }}
            >
              LM
            </div>
            <span className="text-white font-bold text-lg md:text-xl tracking-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              Lex<span style={{ color: '#00AEEF' }}>Media</span>
            </span>
          </motion.a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-gray-300 no-underline rounded-lg transition-colors duration-300"
                whileHover={{ color: '#00AEEF' }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                style={{ textDecoration: 'none' }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#cta"
              className="ml-4 px-5 py-2.5 rounded-full text-sm font-semibold text-white no-underline"
              style={{
                background: 'linear-gradient(135deg, #00AEEF, #40E0D0)',
                textDecoration: 'none',
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0,174,239,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              Commencer
            </motion.a>
          </nav>

          <button
            className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
            style={{ background: 'transparent', border: 'none' }}
          >
            <div className="flex flex-col gap-1.5">
              <motion.span
                className="block w-6 h-0.5 bg-white rounded-full"
                animate={mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
              <motion.span
                className="block w-6 h-0.5 bg-white rounded-full"
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.2 }}
              />
              <motion.span
                className="block w-6 h-0.5 bg-white rounded-full"
                animate={mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="lg:hidden fixed inset-0 top-16 flex flex-col items-center justify-center gap-6"
            style={{ background: 'rgba(10, 22, 40, 0.98)', backdropFilter: 'blur(20px)' }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="text-2xl font-semibold text-white no-underline"
                style={{ textDecoration: 'none' }}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMobileOpen(false)}
                whileHover={{ color: '#00AEEF' }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#cta"
              className="mt-4 px-8 py-3 rounded-full text-lg font-semibold text-white no-underline"
              style={{
                background: 'linear-gradient(135deg, #00AEEF, #40E0D0)',
                textDecoration: 'none',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
              onClick={() => setMobileOpen(false)}
            >
              Commencer
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
