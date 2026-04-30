'use client';

import { AnimatedItem, AnimatedSection } from '@/components/ui/AnimatedSection';
import { portfolioData } from '@/lib/portfolio-data';

export function ProjectsSection() {
  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <div className="container">
        <AnimatedSection>
          <h2 className="heading-md mb-4 text-center">Projetos</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Portfólio de soluções que combinam tecnologia de ponta com design premium
          </p>
        </AnimatedSection>

        <div className="space-y-16">
          {portfolioData.projects.map((project, index) => (
            <AnimatedItem key={project.id} delay={index * 0.1}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <div className="bg-gradient-to-br from-indigo-600/10 to-violet-600/10 rounded-2xl p-8 h-64 flex items-center justify-center">
                    {project.mediaType === 'video' ? (
                      <div className="text-center">
                        <div className="text-5xl mb-2">🎬</div>
                        <p className="text-sm text-gray-600">Vídeo Demo</p>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-5xl mb-2">🖼️</div>
                        <p className="text-sm text-gray-600">Imagem</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                  <div className="inline-block px-3 py-1 bg-indigo-100 rounded-full text-xs font-semibold text-indigo-700 mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">{project.clientArea}</p>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-sm mb-3 text-gray-600">
                      Stack:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-200 rounded-full text-xs text-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-3 text-gray-600">
                      Destaques:
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start text-sm text-gray-700"
                        >
                          <span className="mr-2 text-indigo-600">✓</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </section>
  );
}
