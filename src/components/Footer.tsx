import React from 'react';
import { motion } from 'framer-motion';

const footerLinks = {
  services: [
    { label: 'Annonces l\u00e9gales', href: '#services' },
    { label: 'Newsroom', href: '#services' },
    { label: 'Veille IA', href: '#services' },
    { label: 'Scoring de risque', href: '#features' },
  ],
  ressources: [
    { label: 'Documentation', href: '#' },
    { label: 'Blog', href: '#news' },
    { label: 'Guides pratiques', href: '#' },
    { label: 'API & Int\u00e9grations', href: '#' },
  ],
  entreprise: [
    { label: '\u00c0 propos', href: '#' },
    { label: 'Carri\u00e8res', href: '#' },
    { label: 'Presse', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  legal: [
    { label: 'Mentions l\u00e9gales', href: '#' },
    { label: 'Politique de confidentialit\u00e9', href: '#' },
    { label: 'CGU', href: '#' },
    { label: 'Cookies', href: '#' },
  ],
};

const socialLinks = [
  {
    label: 'LinkedIn',
    href: '#',
    icon: <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />,
  },
  {
    label: 'X',
    href: '#',
    icon: <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />,
  },
  {
    label: 'GitHub',
    href: '#',
    icon: <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />,
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden" style={{ background: '#0A1628' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(0,174,239,0.3), transparent)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20 pb-8 md:pb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12 md:mb-16">
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <motion.a
              href="#hero"
              className="flex items-center gap-2 mb-5 no-underline"
              style={{ textDecoration: 'none' }}
              whileHover={{ scale: 1.02 }}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-extrabold text-white text-sm"
                style={{ background: 'linear-gradient(135deg, #00AEEF, #40E0D0)' }}
              >
                LM
              </div>
              <span className="text-white font-bold text-lg" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                Lex<span style={{ color: '#00AEEF' }}>Media</span>
              </span>
            </motion.a>
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {"La plateforme hybride qui combine LegalTech, m\u00e9dia professionnel et intelligence artificielle au service du droit."}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors duration-300 no-underline"
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    textDecoration: 'none',
                  }}
                  whileHover={{
                    background: 'rgba(0,174,239,0.15)',
                    borderColor: 'rgba(0,174,239,0.3)',
                    scale: 1.1,
                  }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={social.label}
                >
                  <svg className="w-4 h-4" fill="rgba(255,255,255,0.7)" viewBox="0 0 24 24">
                    {social.icon}
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4 capitalize" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }}>
                {category === 'legal' ? 'L\u00e9gal' : category.charAt(0).toUpperCase() + category.slice(1)}
              </h4>
              <ul className="flex flex-col gap-2.5" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-sm no-underline transition-colors duration-300"
                      style={{ color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}
                      whileHover={{ color: '#00AEEF', x: 3 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="pt-6 md:pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className="text-xs md:text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
            {'\u00a9'} 2026 LexMedia. Tous droits r\u00e9serv\u00e9s.
          </p>
          <div className="flex items-center gap-1 text-xs md:text-sm" style={{ color: 'rgba(255,255,255,0.3)' }}>
            <span>{"Fait avec"}</span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ color: '#EF4444' }}
            >
              {'\u2764'}
            </motion.span>
            <span>{"en France"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
