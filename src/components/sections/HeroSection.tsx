'use client';

import { useEffect, useRef } from 'react';
import { motion, easeOut } from 'framer-motion';
import { portfolioData } from '@/lib/portfolio-data';

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set up canvas with device pixel ratio for sharp rendering
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    let animationTime = 0;

    const handleScroll = () => {
      const section = document.querySelector('.hero-section');
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, -rect.top / (section.clientHeight - window.innerHeight))
      );
      scrollProgressRef.current = progress;
      animationTime += 0.016;

      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(() => {
          const canvasRect = canvas.getBoundingClientRect();
          
          // Criar gradiente dinâmico baseado em scroll
          const gradient = ctx.createLinearGradient(
            0,
            0,
            canvasRect.width,
            canvasRect.height
          );
          
          const hue1 = (scrollProgressRef.current * 360 + animationTime * 10) % 360;
          const hue2 = (scrollProgressRef.current * 360 + animationTime * 10 + 120) % 360;
          
          gradient.addColorStop(0, `hsl(${hue1}, 100%, 50%)`);
          gradient.addColorStop(0.5, `hsl(${hue2}, 100%, 45%)`);
          gradient.addColorStop(1, `hsl(${hue1 + 180}, 100%, 40%)`);

          ctx.clearRect(0, 0, canvasRect.width, canvasRect.height);
          
          // Background gradient
          ctx.fillStyle = gradient;
          ctx.fillRect(0, 0, canvasRect.width, canvasRect.height);

          // Animated orbs with blur effect
          ctx.filter = 'blur(40px)';
          for (let i = 0; i < 4; i++) {
            const angle = (scrollProgressRef.current + i * 0.25 + animationTime * 0.3) * Math.PI * 2;
            const radius = Math.min(canvasRect.width, canvasRect.height) * 0.3;
            const x = canvasRect.width / 2 + Math.cos(angle) * radius;
            const y = canvasRect.height / 2 + Math.sin(angle) * radius;

            const orbHue = (hue1 + i * 90) % 360;
            ctx.fillStyle = `hsla(${orbHue}, 100%, 60%, ${0.4 + scrollProgressRef.current * 0.3})`;
            ctx.beginPath();
            ctx.arc(x, y, 100 + scrollProgressRef.current * 50, 0, Math.PI * 2);
            ctx.fill();
          }
          
          ctx.filter = 'none';

          animationFrameRef.current = undefined;
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial draw

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: easeOut },
    },
  };

  return (
    <section className="hero-section h-[500vh] scroll-animation relative">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        {/* Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full block"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

        {/* Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="absolute inset-0 flex items-center justify-center px-6 z-10"
        >
          <div className="max-w-5xl w-full">
            {/* Eyebrow */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center mb-8"
            >
              <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 hover:bg-white/20 transition-all">
                <span className="text-white/80 text-sm font-medium">
                  AI Solutions Architect
                </span>
              </div>
            </motion.div>

            {/* Main Title */}
            <motion.h1
              variants={itemVariants}
              className="text-6xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tighter text-center"
            >
              <span className="block">Transformando</span>
              <span className="block">Complexidade Técnica</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                em Luxo Digital
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-white/80 mb-12 text-center leading-relaxed max-w-3xl mx-auto font-light"
            >
              Engenharia robusta + IA Generativa. Construo motores digitais imersivos
              de alta conversão para marcas que buscam performance com estética de elite.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-bold rounded-xl shadow-2xl hover:shadow-3xl transition-all text-lg"
              >
                {portfolioData.hero.callToAction}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all text-lg"
              >
                Ver Trabalhos
              </motion.button>
            </motion.div>

            {/* Stats Row */}
            <motion.div>
                <div className="mt-16 flex flex-col sm:flex-row gap-12 justify-center items-center">
                </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
        >
          <div className="flex flex-col items-center">
            <span className="text-white/60 text-sm mb-2">Scroll</span>
            <svg
              className="w-6 h-6 text-white/60"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
