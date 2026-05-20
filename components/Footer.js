'use client';

import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiFacebook, FiInstagram, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer id="contato" className="bg-primary text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="font-bold text-lg text-primary">T</span>
              </div>
              <h3 className="font-display text-2xl font-bold">TERRAZA</h3>
            </div>
            <p className="text-gray-300 text-sm">
              Urbanismo e inovação ao seu alcance. Transformando espaços, criando comunidades.
            </p>
          </motion.div>

          {/* Quick links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#galeria" className="hover:text-accent transition-colors">
                  Galeria
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Projetos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Contato</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center gap-3">
                <FiPhone className="text-accent" />
                <span>(11) 0000-0000</span>
              </div>
              <div className="flex items-center gap-3">
                <FiMail className="text-accent" />
                <span>info@terraza.com.br</span>
              </div>
              <div className="flex items-start gap-3">
                <FiMapPin className="text-accent flex-shrink-0 mt-1" />
                <span>São Paulo, SP</span>
              </div>
            </div>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FiFacebook className="text-accent" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FiInstagram className="text-accent" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center hover:bg-opacity-30 transition-all"
              >
                <FiLinkedin className="text-accent" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center text-gray-400 text-sm"
          >
            &copy; 2026 Terraza Urbanismo. Todos os direitos reservados. | Desenvolvido com{' '}
            <span className="text-accent">♥</span>
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
