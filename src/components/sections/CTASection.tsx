'use client';

import { AnimatedItem, AnimatedSection } from '@/components/ui/AnimatedSection';
import { Button } from '@/components/ui/Button';

export function CTASection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="container">
        <AnimatedSection>
          <div className="text-center">
            <h2 className="heading-md mb-6 text-white">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Use this template and skill pack to create premium, scroll-animated
              websites that stand out.
            </p>
            <Button variant="secondary">Get Started</Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
