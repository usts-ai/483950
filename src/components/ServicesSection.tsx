import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 md:w-12 md:h-12">
        <path d="M24 4L6 14v4h36v-4L24 4z" fill="#00AEEF" opacity={0.2} />
        <path d="M24 4L6 14v4h36v-4L24 4z" stroke="#00AEEF" strokeWidth={2} strokeLinejoin="round" />
        <rect x="10" y="20" width="4" height="16" rx="1" fill="#00AEEF" opacity={0.5} />
        <rect x="22" y="20" width="4" height="16" rx="1" fill="#00AEEF" opacity={0.5} />
        <rect x="34" y="20" width="4" height="16" rx="1" fill="#00AEEF" opacity={0.5} />
        <rect x="6" y="38" width="36" height="4" rx="2" fill="#00AEEF" />
      </svg>
    ),
    title: 'LegalTech',
    subtitle: 'Annonces l\u00e9gales simplifi\u00e9es',
    description: "Publiez vos annonces l\u00e9gales en quelques clics gr\u00e2ce \u00e0 notre tunnel de publication intelligent. G\u00e9n\u00e9ration automatique de documents, v\u00e9rification d'authenticit\u00e9 et conformit\u00e9 garantie.",
    features: ['Publication en 3 minutes', 'Documents auto-g\u00e9n\u00e9r\u00e9s', 'Conformit\u00e9 juridique'],
    gradient: 'linear-gradient(135deg, #00AEEF, #0077B6)',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 md:w-12 md:h-12">
        <rect x="4" y="8" width="40" height="32" rx="4" fill="#7B1FA2" opacity={0.2} />
        <rect x="4" y="8" width="40" height="32" rx="4" stroke="#7B1FA2" strokeWidth={2} />
        <circle cx="18" cy="22" r="5" fill="#7B1FA2" opacity={0.5} />
        <path d="M28 18h10M28 24h8M12 34h24" stroke="#7B1FA2" strokeWidth={2} strokeLinecap="round" />
      </svg>
    ),
    title: 'MediaTech',
    subtitle: 'Newsroom professionnelle',
    description: "Un CMS complet pour la publication d'articles, vid\u00e9os et podcasts. Outils de mon\u00e9tisation int\u00e9gr\u00e9s pour les journalistes et cr\u00e9ateurs de contenu.",
    features: ['CMS multi-format', 'Mon\u00e9tisation int\u00e9gr\u00e9e', 'Distribution automatis\u00e9e'],
    gradient: 'linear-gradient(135deg, #7B1FA2, #E040FB)',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168d8c?w=800&q=80',
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10 md:w-12 md:h-12">
        <circle cx="24" cy="24" r="18" fill="#40E0D0" opacity={0.2} />
        <circle cx="24" cy="24" r="18" stroke="#40E0D0" strokeWidth={2} />
        <circle cx="24" cy="24" r="6" fill="#40E0D0" />
        <path d="M24 10v4M24 34v4M10 24h4M34 24h4" stroke="#40E0D0" strokeWidth={2} strokeLinecap="round" />
        <path d="M14.5 14.5l3 3M30.5 30.5l3 3M14.5 33.5l3-3M30.5 17.5l3-3" stroke="#40E0D0" strokeWidth={2} strokeLinecap="round" />
      </svg>
    ),
    title: 'DataTech & IA',
    subtitle: 'Intelligence \u00e9conomique',
    description: "Des agents IA pour le scoring de risque, la r\u00e9daction assist\u00e9e et les alertes en temps r\u00e9el sur les donn\u00e9es l\u00e9gales. Transformez les donn\u00e9es en avantage comp\u00e9titif.",
    features: ['IA pr\u00e9dictive', 'Alertes temps r\u00e9el', 'Scoring avanc\u00e9'],
    gradient: 'linear-gradient(135deg, #40E0D0, #00AEEF)',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
];

const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative py-20 md:py-28 lg:py-32 overflow-hidden" style={{ background: '#F8FAFC' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(0,174,239,0.1), transparent 70%)' }}
        />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(123,31,162,0.1), transparent 70%)' }}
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
            style={{ background: 'rgba(0,174,239,0.1)', color: '#00AEEF' }}
          >
            Nos services
          </motion.span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4 md:mb-6" style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
            {"Un \u00e9cosyst\u00e8me"}{' '}
            <span className="text-gradient">complet</span>
          </h2>
          <p className="text-base md:text-lg max-w-2xl mx-auto" style={{ color: '#64748B' }}>
            {"Trois piliers technologiques au service des professionnels du droit et de l'information."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="group relative rounded-2xl overflow-hidden"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ y: -8, boxShadow: '0 25px 60px rgba(0,0,0,0.1)' }}
            >
              <div className="relative h-44 md:h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0" style={{ background: `${service.gradient}`, opacity: 0.75 }} />
                <div className="absolute bottom-4 left-4">{service.icon}</div>
              </div>

              <div className="p-5 md:p-6 lg:p-7">
                <h3 className="text-xl md:text-2xl font-bold mb-1" style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                  {service.title}
                </h3>
                <p className="text-sm font-medium mb-3" style={{ color: '#00AEEF' }}>
                  {service.subtitle}
                </p>
                <p className="text-sm md:text-base mb-5 leading-relaxed" style={{ color: '#64748B' }}>
                  {service.description}
                </p>

                <div className="flex flex-col gap-2">
                  {service.features.map((f) => (
                    <div key={f} className="flex items-center gap-2 text-sm" style={{ color: '#334155' }}>
                      <svg className="w-4 h-4 flex-shrink-0" style={{ color: '#40E0D0' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: service.gradient }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.8 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
