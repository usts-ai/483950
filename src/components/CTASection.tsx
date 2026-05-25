import React from 'react';
import { motion } from 'framer-motion';

const CTASection: React.FC = () => {
  return (
    <section id="cta" className="relative py-20 md:py-28 lg:py-32 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0A1628, #002D62, #1a0a2e)' }} />
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 30% 40%, rgba(0,174,239,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(123,31,162,0.15) 0%, transparent 60%)',
          }}
        />
      </div>

      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 200 + i * 100,
            height: 200 + i * 100,
            border: '1px solid rgba(0,174,239,0.08)',
            right: `${-5 + i * 10}%`,
            top: `${10 + i * 15}%`,
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20 + i * 10, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 md:mb-8 text-xs md:text-sm font-medium"
            style={{
              background: 'rgba(0,174,239,0.1)',
              border: '1px solid rgba(0,174,239,0.3)',
              color: '#00AEEF',
            }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#40E0D0' }} />
            {"Acc\u00e8s anticip\u00e9 disponible"}
          </motion.div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white mb-5 md:mb-7 leading-tight" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {"Pr\u00eat \u00e0 transformer votre"}{' '}
            <span className="text-gradient">pratique juridique</span>
            {' ?'}
          </h2>

          <p className="text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 md:mb-10" style={{ color: 'rgba(255,255,255,0.6)' }}>
            {"Rejoignez des milliers de professionnels qui font d\u00e9j\u00e0 confiance \u00e0 LexMedia pour simplifier leur quotidien."}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              href="#cta"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full text-white font-semibold text-base md:text-lg no-underline"
              style={{
                background: 'linear-gradient(135deg, #00AEEF, #40E0D0)',
                textDecoration: 'none',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 50px rgba(0,174,239,0.4)',
              }}
              whileTap={{ scale: 0.95 }}
            >
              {"D\u00e9marrer gratuitement"}
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
            <motion.a
              href="#services"
              className="inline-flex items-center justify-center px-8 py-4 rounded-full font-semibold text-base md:text-lg no-underline"
              style={{
                border: '2px solid rgba(255,255,255,0.2)',
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
              }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(255,255,255,0.4)' }}
              whileTap={{ scale: 0.95 }}
            >
              {"Demander une d\u00e9mo"}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
