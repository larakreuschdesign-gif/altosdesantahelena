'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToGallery = () => {
    const element = document.getElementById('galeria');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen bg-gradient-to-br from-slate-900 via-primary to-slate-800 flex items-center justify-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 md:px-8">
        {/* Subtitle animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block bg-accent bg-opacity-20 text-accent px-6 py-2 rounded-full text-sm font-semibold tracking-wider">
            TERRAZA URBANISMO
          </span>
        </motion.div>

        {/* Main title animation */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
        >
          Entrega 1ª Fase e Parque Santa Helena
        </motion.h1>

        {/* Subtitle text animation */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl text-gray-200 mb-12 font-light"
        >
          Reviva os melhores momentos deste marco especial.
        </motion.p>

        {/* CTA Button animation */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          onClick={scrollToGallery}
          whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(212, 165, 116, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center justify-center px-10 py-4 bg-accent text-white font-semibold text-lg rounded-lg hover:bg-opacity-90 transition-all shadow-lg"
        >
          Ver Galeria
          <svg className="ml-3 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, delay: 1.2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-accent rounded-full flex justify-center">
          <div className="w-1 h-2 bg-accent rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
}
