'use client';

import { AnimatedItem, AnimatedSection } from '@/components/ui/AnimatedSection';
import { portfolioData } from '@/lib/portfolio-data';

export function AboutSection() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="container">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-md mb-8">Sobre</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-12">
              {portfolioData.about.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <AnimatedItem delay={0.1}>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-indigo-600">
                    Core Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.about.coreStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem delay={0.2}>
                <div>
                  <h3 className="font-bold text-lg mb-4 text-violet-600">
                    AI Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {portfolioData.about.aiStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 bg-violet-100 rounded-full text-sm font-medium text-violet-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedItem>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
