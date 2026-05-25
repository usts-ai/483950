import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FloatingShape: React.FC<{
  size: number;
  x: string;
  y: string;
  delay: number;
  color: string;
  shape?: 'circle' | 'square' | 'hexagon';
}> = ({ size, x, y, delay, color, shape = 'circle' }) => (
  <motion.div
    className="absolute"
    style={{ left: x, top: y, width: size, height: size }}
    animate={{
      y: [0, -25, 0],
      rotate: [0, shape === 'square' ? 90 : 15, 0],
      scale: [1, 1.1, 1],
    }}
    transition={{
      duration: 6 + delay,
      repeat: Infinity,
      ease: 'easeInOut',
      delay,
    }}
  >
    <div
      style={{
        width: '100%',
        height: '100%',
        background: color,
        borderRadius: shape === 'circle' ? '50%' : shape === 'square' ? '15%' : '50%',
        opacity: 0.15,
        filter: 'blur(1px)',
      }}
    />
  </motion.div>
);

const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 200]);
  const textY = useTransform(scrollY, [0, 500], [0, 100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const titleWords = ['La plateforme', 'qui r\u00e9invente', 'le droit', 'et les m\u00e9dias'];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(135deg, #0A1628 0%, #002D62 40%, #0A1628 70%, #1a0a2e 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 20% 50%, rgba(0,174,239,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(123,31,162,0.12) 0%, transparent 50%), radial-gradient(ellipse at 50% 80%, rgba(64,224,208,0.08) 0%, transparent 50%)',
          }}
        />
      </motion.div>

      <FloatingShape size={120} x="10%" y="15%" delay={0} color="#00AEEF" shape="circle" />
      <FloatingShape size={80} x="75%" y="20%" delay={1.5} color="#7B1FA2" shape="square" />
      <FloatingShape size={60} x="85%" y="65%" delay={2.5} color="#40E0D0" shape="circle" />
      <FloatingShape size={100} x="5%" y="70%" delay={1} color="#00AEEF" shape="square" />
      <FloatingShape size={50} x="45%" y="10%" delay={3} color="#7B1FA2" shape="circle" />
      <FloatingShape size={70} x="60%" y="80%" delay={0.5} color="#40E0D0" shape="square" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 400 + i * 200,
              height: 400 + i * 200,
              border: '1px solid rgba(0,174,239,0.06)',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 30 + i * 15, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-32 md:pb-24 w-full"
        style={{ y: textY, opacity }}
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 md:mb-8 text-xs md:text-sm font-medium"
            style={{
              background: 'rgba(0,174,239,0.1)',
              border: '1px solid rgba(0,174,239,0.3)',
              color: '#00AEEF',
            }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#40E0D0' }} />
            {"Propuls\u00e9 par l'Intelligence Artificielle"}
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 md:mb-8" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {titleWords.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-3 md:mr-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.15, duration: 0.7, ease: 'easeOut' }}
                style={{
                  color: i === 2 || i === 3 ? '#00AEEF' : '#FFFFFF',
                }}
              >
                {word}{' '}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="text-base sm:text-lg md:text-xl max-w-2xl mb-8 md:mb-10 leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.7)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
          >
            {"LexMedia combine la puissance du LegalTech, la richesse d'une newsroom professionnelle et l'intelligence artificielle pour transformer votre quotidien juridique et m\u00e9diatique."}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.7 }}
          >
            <motion.a
              href="#services"
              className="inline-flex items-center justify-center px-7 py-3.5 md:px-8 md:py-4 rounded-full text-white font-semibold text-base md:text-lg no-underline"
              style={{
                background: 'linear-gradient(135deg, #00AEEF, #40E0D0)',
                textDecoration: 'none',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 40px rgba(0,174,239,0.4)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              {"D\u00e9couvrir nos services"}
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
            <motion.a
              href="#features"
              className="inline-flex items-center justify-center px-7 py-3.5 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg no-underline"
              style={{
                border: '2px solid rgba(0,174,239,0.4)',
                color: '#00AEEF',
                background: 'rgba(0,174,239,0.05)',
                textDecoration: 'none',
              }}
              whileHover={{
                scale: 1.05,
                borderColor: '#00AEEF',
                background: 'rgba(0,174,239,0.1)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              En savoir plus
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className="hidden md:grid grid-cols-3 gap-6 mt-16 lg:mt-20 max-w-3xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.7 }}
        >
          {[
            { num: '15K+', label: 'Annonces publi\u00e9es' },
            { num: '2M+', label: 'Articles consult\u00e9s' },
            { num: '98%', label: 'Satisfaction client' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="text-center p-4 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
              whileHover={{
                background: 'rgba(0,174,239,0.08)',
                borderColor: 'rgba(0,174,239,0.2)',
              }}
            >
              <div className="text-2xl lg:text-3xl font-bold text-gradient mb-1">{stat.num}</div>
              <div className="text-xs lg:text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.4)' }}>Scroller</span>
        <div
          className="w-6 h-10 rounded-full flex items-start justify-center p-2"
          style={{ border: '2px solid rgba(255,255,255,0.2)' }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: '#00AEEF' }}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
