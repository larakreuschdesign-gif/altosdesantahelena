'use client';

import { motion } from 'framer-motion';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center space-x-3"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">T</span>
          </div>
          <div>
            <h1 className="text-primary font-bold text-lg hidden md:block">TERRAZA</h1>
            <p className="text-xs text-gray-600 hidden md:block">Urbanismo</p>
          </div>
        </motion.div>

        <motion.nav
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:flex items-center space-x-8"
        >
          <a href="#galeria" className="text-gray-700 hover:text-primary transition-colors">
            Galeria
          </a>
          <a href="#sobre" className="text-gray-700 hover:text-primary transition-colors">
            Sobre
          </a>
          <a href="#contato" className="text-gray-700 hover:text-primary transition-colors">
            Contato
          </a>
        </motion.nav>
      </div>
    </header>
  );
}
