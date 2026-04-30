'use client';

import { AnimatedSection } from '@/components/ui/AnimatedSection';
import { portfolioData } from '@/lib/portfolio-data';
import { motion } from 'framer-motion';

export function ContactSection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-br from-indigo-900 via-purple-900 to-violet-900 text-white">
      <div className="container">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="heading-md mb-6">
              {portfolioData.contact.messagePrompt}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 mb-12">
              <motion.a
                href={`mailto:${portfolioData.contact.email}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-6 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="text-2xl mb-2">✉️</div>
                <p className="text-sm text-white/70 mb-2">Email</p>
                <p className="font-semibold text-white break-all">{portfolioData.contact.email}</p>
              </motion.a>

              <motion.a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-6 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 hover:bg-white/20 transition-all"
              >
                <div className="text-2xl mb-2">💻</div>
                <p className="text-sm text-white/70 mb-2">GitHub</p>
                <p className="font-semibold text-white">SudoMaster7</p>
              </motion.a>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-lg shadow-2xl hover:shadow-xl transition-all"
              onClick={() => {
                const mailtoLink = `mailto:${portfolioData.contact.email}?subject=Projeto%20Novo`;
                window.location.href = mailtoLink;
              }}
            >
              Iniciar Conversa
            </motion.button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
