import React from 'react';
import { motion } from 'framer-motion';

const articles = [
  {
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80',
    category: 'LegalTech',
    date: '22 mai 2026',
    title: "R\u00e9forme des annonces l\u00e9gales : ce qui change en 2026",
    excerpt: "D\u00e9couvrez les nouvelles obligations et comment notre plateforme s'adapte automatiquement aux \u00e9volutions r\u00e9glementaires.",
    readTime: '5 min',
  },
  {
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
    category: 'Intelligence Artificielle',
    date: '18 mai 2026',
    title: "Comment l'IA r\u00e9volutionne la veille juridique",
    excerpt: "Les agents IA de LexMedia analysent des millions de donn\u00e9es pour anticiper les risques et opportunit\u00e9s.",
    readTime: '7 min',
  },
  {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    category: 'M\u00e9dia',
    date: '14 mai 2026',
    title: "Le futur du journalisme juridique est num\u00e9rique",
    excerpt: "Notre newsroom int\u00e9gr\u00e9e permet aux journalistes de produire et mon\u00e9tiser du contenu de qualit\u00e9.",
    readTime: '4 min',
  },
];

const NewsSection: React.FC = () => {
  return (
    <section id="news" className="relative py-20 md:py-28 lg:py-32 overflow-hidden" style={{ background: '#F8FAFC' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 md:mb-16 gap-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <motion.span
              className="inline-block px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-4"
              style={{ background: 'rgba(0,174,239,0.1)', color: '#00AEEF' }}
            >
              {"Actualit\u00e9s"}
            </motion.span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold" style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
              {"Derni\u00e8res"}{' '}
              <span className="text-gradient">nouvelles</span>
            </h2>
          </div>
          <motion.a
            href="#news"
            className="inline-flex items-center gap-2 text-sm md:text-base font-semibold no-underline"
            style={{ color: '#00AEEF', textDecoration: 'none' }}
            whileHover={{ x: 5 }}
          >
            Voir tous les articles
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {articles.map((article, i) => (
            <motion.article
              key={article.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ background: '#FFFFFF', border: '1px solid #E2E8F0' }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -6, boxShadow: '0 20px 50px rgba(0,0,0,0.08)' }}
            >
              <div className="relative h-48 md:h-52 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold text-white"
                    style={{ background: 'rgba(0,174,239,0.85)', backdropFilter: 'blur(4px)' }}
                  >
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <div className="flex items-center gap-3 mb-3 text-xs md:text-sm" style={{ color: '#94A3B8' }}>
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full" style={{ background: '#CBD5E1' }} />
                  <span>{article.readTime} de lecture</span>
                </div>
                <h3
                  className="text-lg md:text-xl font-bold mb-3 leading-tight transition-colors duration-300 group-hover:text-[#00AEEF]"
                  style={{ color: '#0A1628', fontFamily: 'Plus Jakarta Sans, sans-serif' }}
                >
                  {article.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: '#64748B' }}>
                  {article.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm font-semibold" style={{ color: '#00AEEF' }}>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">Lire la suite</span>
                  <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
