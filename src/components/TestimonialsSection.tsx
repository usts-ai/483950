import React from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "LexMedia a compl\u00e8tement transform\u00e9 notre gestion des annonces l\u00e9gales. Ce qui prenait des heures se fait d\u00e9sormais en quelques minutes.",
    name: 'Sophie Laurent',
    role: 'Avocate associ\u00e9e, Cabinet Duval & Associ\u00e9s',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80',
    rating: 5,
  },
  {
    quote: "La plateforme de veille juridique aliment\u00e9e par l'IA nous permet d'anticiper les \u00e9volutions r\u00e9glementaires avec une pr\u00e9cision remarquable.",
    name: 'Marc Dubois',
    role: 'Expert-comptable, Groupe Fiduciaire',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
    rating: 5,
  },
  {
    quote: "En tant que journaliste, la newsroom de LexMedia m'offre des outils de publication et de mon\u00e9tisation in\u00e9gal\u00e9s sur le march\u00e9.",
    name: 'Claire Moreau',
    role: 'Journaliste juridique ind\u00e9pendante',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
    rating: 5,
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-20 md:py-28 lg:py-32 overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0,174,239,0.04), transparent 70%)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-6"
            style={{ background: 'rgba(64,224,208,0.1)', color: '#40E0D0' }}
          >
            {"T\u00e9moignages"}
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4" style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {"Ils nous font"}{' '}
            <span className="text-gradient">confiance</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
            {"Des professionnels du droit et des m\u00e9dias t\u00e9moignent de leur exp\u00e9rience avec LexMedia."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="relative p-6 md:p-8 rounded-2xl"
              style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -5, boxShadow: '0 20px 50px rgba(0,0,0,0.06)' }}
            >
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, j) => (
                  <svg key={j} className="w-5 h-5" style={{ color: '#FBBF24' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <svg className="w-8 h-8 md:w-10 md:h-10 mb-4" style={{ color: 'rgba(0,174,239,0.2)' }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-sm md:text-base leading-relaxed mb-6" style={{ color: '#475569' }}>
                {t.quote}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-11 h-11 md:w-12 md:h-12 rounded-full object-cover"
                  style={{ border: '2px solid #E2E8F0' }}
                />
                <div>
                  <div className="font-bold text-sm md:text-base" style={{ color: '#0A1628' }}>{t.name}</div>
                  <div className="text-xs md:text-sm" style={{ color: '#94A3B8' }}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
