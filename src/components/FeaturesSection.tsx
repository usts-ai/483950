import React from 'react';
import { motion } from 'framer-motion';

const features = [
  {
    tag: 'Publication intelligente',
    title: "Publiez vos annonces l\u00e9gales en un \u00e9clair",
    description: "Notre tunnel de publication guid\u00e9 par l'IA simplifie chaque \u00e9tape. De la saisie \u00e0 la validation, tout est automatis\u00e9 pour vous faire gagner un temps pr\u00e9cieux.",
    points: [
      'Formulaires pr\u00e9-remplis intelligemment',
      "V\u00e9rification automatique de conformit\u00e9",
      'G\u00e9n\u00e9ration de documents PDF certifi\u00e9s',
      'Suivi en temps r\u00e9el du statut',
    ],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    gradient: 'linear-gradient(135deg, rgba(0,174,239,0.9), rgba(64,224,208,0.9))',
  },
  {
    tag: 'Intelligence Artificielle',
    title: "L'IA au service de votre veille juridique",
    description: "Nos agents IA analysent en continu les donn\u00e9es l\u00e9gales et \u00e9conomiques pour vous fournir des alertes pertinentes et un scoring de risque pr\u00e9cis.",
    points: [
      'Scoring de risque pr\u00e9dictif',
      'R\u00e9daction assist\u00e9e par GPT-4o',
      'Alertes personnalis\u00e9es en temps r\u00e9el',
      "Analyse s\u00e9mantique des documents",
    ],
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    gradient: 'linear-gradient(135deg, rgba(123,31,162,0.9), rgba(0,174,239,0.9))',
  },
];

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative py-20 md:py-28 lg:py-32 overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-14 md:mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            className="inline-block px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-6"
            style={{ background: 'rgba(123,31,162,0.1)', color: '#7B1FA2' }}
          >
            {"Fonctionnalit\u00e9s"}
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 md:mb-6" style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {"Une technologie"}{' '}
            <span className="text-gradient-purple">{"d'avant-garde"}</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
            {"Des outils puissants con\u00e7us pour les professionnels les plus exigeants."}
          </p>
        </motion.div>

        <div className="flex flex-col gap-16 md:gap-24">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-14`}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
            >
              <div className="w-full lg:w-1/2">
                <motion.div
                  className="relative rounded-2xl overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-60 sm:h-72 md:h-80 lg:h-96 object-cover"
                  />
                  <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-80" style={{ background: feature.gradient, opacity: 0.6 }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}
                      whileHover={{ scale: 1.15 }}
                    >
                      <svg className="w-8 h-8 md:w-10 md:h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        {i === 0 ? (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        )}
                      </svg>
                    </motion.div>
                  </div>
                </motion.div>
              </div>

              <div className="w-full lg:w-1/2">
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                  style={{ background: i === 0 ? 'rgba(0,174,239,0.1)' : 'rgba(123,31,162,0.1)', color: i === 0 ? '#00AEEF' : '#7B1FA2' }}
                >
                  {feature.tag}
                </span>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-extrabold mb-4 md:mb-5 leading-tight" style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {feature.title}
                </h3>
                <p className="text-base md:text-lg mb-6 md:mb-8 leading-relaxed" style={{ color: '#64748B' }}>
                  {feature.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                  {feature.points.map((point, j) => (
                    <motion.div
                      key={point}
                      className="flex items-start gap-3 p-3 rounded-xl"
                      style={{ background: '#F8FAFC' }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: j * 0.1, duration: 0.4 }}
                    >
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'linear-gradient(135deg, #00AEEF, #40E0D0)' }}>
                        <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-sm md:text-base font-medium" style={{ color: '#334155' }}>{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
