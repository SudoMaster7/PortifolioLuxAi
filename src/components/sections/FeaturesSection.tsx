'use client';

import { AnimatedItem, AnimatedSection } from '@/components/ui/AnimatedSection';
import { portfolioData } from '@/lib/portfolio-data';

const serviceIcons = {
  CodeIcon: '💻',
  VideoIcon: '🎬',
  DatabaseIcon: '⚙️',
};

export function FeaturesSection() {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container">
        <AnimatedSection>
          <h2 className="heading-md mb-4 text-center">Serviços</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Soluções personalizadas para elevar sua presença digital
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioData.services.map((service, index) => (
            <AnimatedItem key={service.id} delay={index * 0.1}>
              <div className="p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all h-full">
                <div className="text-5xl mb-4">
                  {serviceIcons[service.icon as keyof typeof serviceIcons] || '✨'}
                </div>
                <h3 className="font-bold text-xl mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}
