# 🎬 Guia Completo: Frame Sequences, Projetos & Componentes

Um guia passo a passo para evoluir seu portfólio com animações premium e novos componentes.

---

## 📋 Índice

1. [Frame Sequences (Animações Scroll)](#frame-sequences)
2. [Adicionar Mais Projetos](#adicionar-projetos)
3. [Implementar Galeria](#galeria)
4. [Novos Componentes](#componentes)

---

## <a name="frame-sequences"></a>🎞️ Frame Sequences: Do Prompt ao Código

### O que são Frame Sequences?

São **100-120 imagens estáticas** que seu scroll "scrubba" (percorre) para criar a ilusão de animação 3D em movimento. É exatamente como a página do AirPods Pro, Lusion, Igloo.

### ⚙️ Pipeline Completo

```
Prompt → 3D Render → Imagens → Código → Website
```

---

### Passo 1️⃣: Criar o Prompt para IA/Blender

**Se usar Midjourney/DALL-E** para gerar frames:

```
Prompt para Midjourney:

"Premium 3D product reveal animation. Frame 1 of 120 keyframe sequence. 
Product [DESCRICAO] rotating 360 degrees with smooth cinematic lighting. 
Ultra-realistic, luxury brand, high contrast, professional photography style.
Shot on IMAX. --video --quality 5 --style raw"
```

**Melhor: Use Blender (gratuito)**

```
1. Abra Blender
2. Importe ou crie seu modelo 3D
3. Configure luzes cinematográficas (3-point lighting)
4. Defina a câmera circular ao redor do produto
5. Configure 120 frames (4 segundos @ 30fps)
6. Output > Image Sequence > PNG (com alpha) ou JPG (cobertura total)
7. Nomeie: frame_0001.png, frame_0002.png, ... frame_0120.png
```

---

### Passo 2️⃣: Preparar as Imagens

```bash
# Estrutura de pastas necessária
public/
├── frames/
│   ├── hero-sequence/
│   │   ├── frame_0001.jpg   # Começa aqui
│   │   ├── frame_0002.jpg
│   │   ├── frame_0003.jpg
│   │   └── ... frame_0120.jpg
│   └── product-showcase/
│       ├── frame_0001.jpg
│       └── ... frame_0090.jpg
```

**Otimizar Imagens:**

```bash
# Usando ImageMagick (instale via: brew install imagemagick)
mogrify -quality 80 -resize 1920x1080 public/frames/hero-sequence/*.jpg

# Isso reduz tamanho sem perder qualidade
# Resultado: ~80KB por frame = ~9.6MB total (prático)
```

---

### Passo 3️⃣: Implementar no Código

Abra [src/components/sections/HeroSection.tsx](../src/components/sections/HeroSection.tsx)

**Atualize o component assim:**

```tsx
'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/lib/portfolio-data';

const FRAME_COUNT = 120; // Quantidade de frames
const FRAME_PATH = '/frames/hero-sequence/frame_'; // Caminho na pasta public

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const animationFrameRef = useRef<number>();
  const scrollProgressRef = useRef(0);
  const imagesLoadedRef = useRef(0);

  // 1️⃣ PRÉ-CARREGAR TODAS AS IMAGENS
  useEffect(() => {
    const loadFrames = async () => {
      const images: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameNum = String(i).padStart(4, '0'); // 0001, 0002, etc
        img.src = `${FRAME_PATH}${frameNum}.jpg`;

        img.onload = () => {
          loadedCount++;
          imagesLoadedRef.current = loadedCount;
          // Opcional: mostrar barra de progresso
          console.log(`Carregado: ${loadedCount}/${FRAME_COUNT}`);
        };

        img.onerror = () => {
          console.error(`Falha ao carregar: ${img.src}`);
        };

        images.push(img);
      }

      framesRef.current = images;
    };

    loadFrames();
  }, []);

  // 2️⃣ CANVAS PARA DESENHAR FRAMES
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || framesRef.current.length === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Device pixel ratio para retina
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const handleScroll = () => {
      const section = document.querySelector('.hero-section');
      if (!section) return;

      const sectionRect = section.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(
          1,
          -sectionRect.top / (section.clientHeight - window.innerHeight)
        )
      );
      scrollProgressRef.current = progress;

      if (!animationFrameRef.current) {
        animationFrameRef.current = requestAnimationFrame(() => {
          // 3️⃣ CALCULAR QUAL FRAME MOSTRAR
          const frameIndex = Math.floor(progress * (FRAME_COUNT - 1));
          const currentFrame = framesRef.current[frameIndex];

          if (currentFrame && currentFrame.complete) {
            // Desenhar imagem com object-fit: cover
            const canvasRect = canvas.getBoundingClientRect();
            const imgAspect = currentFrame.width / currentFrame.height;
            const canvasAspect = canvasRect.width / canvasRect.height;

            let sx = 0, sy = 0, sw = currentFrame.width, sh = currentFrame.height;

            if (imgAspect > canvasAspect) {
              // Imagem mais larga
              sw = currentFrame.height * canvasAspect;
              sx = (currentFrame.width - sw) / 2;
            } else {
              // Imagem mais alta
              sh = currentFrame.width / canvasAspect;
              sy = (currentFrame.height - sh) / 2;
            }

            ctx.clearRect(0, 0, canvasRect.width, canvasRect.height);
            ctx.drawImage(currentFrame, sx, sy, sw, sh, 0, 0, canvasRect.width, canvasRect.height);
          }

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

  return (
    <section className="hero-section h-[500vh]">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full block" />

        {/* Loading bar (opcional) */}
        {imagesLoadedRef.current < FRAME_COUNT && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
            <div className="w-48 h-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white transition-all"
                style={{
                  width: `${(imagesLoadedRef.current / FRAME_COUNT) * 100}%`,
                }}
              />
            </div>
            <p className="text-white text-center mt-2 text-sm">
              Carregando... {imagesLoadedRef.current}/{FRAME_COUNT}
            </p>
          </div>
        )}

        {/* Conteúdo sobreposto (mesmo de antes) */}
        <motion.div className="absolute inset-0 flex items-center justify-center px-6 z-10">
          {/* ... seu conteúdo aqui ... */}
        </motion.div>
      </div>
    </section>
  );
}
```

---

### Passo 4️⃣: Adicionar Segundas Animações

Se quer **2 canvas** diferentes (ex: hero + product showcase):

```tsx
// src/components/sections/ProductShowcaseSection.tsx
const FRAME_COUNT = 90;
const FRAME_PATH = '/frames/product-showcase/frame_';

export function ProductShowcaseSection() {
  // ... mesmo logic do HeroSection acima, mas com caminhos diferentes
}
```

---

## <a name="adicionar-projetos"></a>➕ Adicionar Mais Projetos

### Opção 1: Direto no portfolio-data.ts

Abra [src/lib/portfolio-data.ts](../src/lib/portfolio-data.ts)

```typescript
export const portfolioData = {
  // ... resto do código ...

  projects: [
    // ... projetos existentes ...
    
    // NOVO PROJETO
    {
      id: "meu-novo-projeto",
      title: "Novo Projeto Incrível",
      category: "Full-Stack / AI",
      clientArea: "Tech",
      description: "Descrição do projeto em detalhes...",
      techStack: ["Next.js", "TensorFlow", "Framer Motion"],
      mediaType: "video", // ou "image"
      mediaUrl: "/assets/projects/novo.mp4",
      highlights: [
        "Destaque 1",
        "Destaque 2",
        "Destaque 3"
      ]
    }
  ]
};
```

### Opção 2: Usar Banco de Dados (Firebase/Supabase)

Para adicionar projetos sem editar código:

```bash
npm install @supabase/supabase-js
```

Depois criar um hook:

```tsx
// src/hooks/useProjects.ts
import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_KEY!
);

export function useProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    supabase
      .from('projects')
      .select('*')
      .then(({ data }) => setProjects(data || []));
  }, []);

  return projects;
}
```

---

## <a name="galeria"></a>🖼️ Componente Galeria

### Criar arquivo: src/components/sections/GallerySection.tsx

```tsx
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '@/components/ui/AnimatedSection';

const galleryItems = [
  {
    id: 1,
    title: 'Project 1',
    image: '/gallery/1.jpg',
    category: 'Web Design',
  },
  {
    id: 2,
    title: 'Project 2',
    image: '/gallery/2.jpg',
    category: 'AI Tools',
  },
  // ... mais items
];

export function GallerySection() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'Web Design', 'AI Tools', 'Video'];

  return (
    <section className="py-24 md:py-32 bg-black">
      <div className="container">
        <AnimatedSection>
          <h2 className="heading-md mb-12 text-white text-center">Galeria</h2>
        </AnimatedSection>

        {/* Filtros */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filter === cat
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              layoutId={`gallery-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className="group cursor-pointer relative overflow-hidden rounded-xl h-64 md:h-80"
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="text-sm text-white/60 mb-1">{item.category}</p>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                layoutId={`gallery-${selectedId}`}
                className="max-w-4xl w-full rounded-xl overflow-hidden"
              >
                <img
                  src={galleryItems.find((i) => i.id === selectedId)?.image}
                  alt="Full size"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
```

**Adicione ao page.tsx:**

```tsx
import { GallerySection } from '@/components/sections/GallerySection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <ProjectsSection />
      <GallerySection /> {/* ← Novo */}
      <ContactSection />
    </main>
  );
}
```

---

## <a name="componentes"></a>✨ Componentes Interessantes para o Futuro

### 1. **Testimonials / Depoimentos**

```tsx
// src/components/sections/TestimonialsSection.tsx
export function TestimonialsSection() {
  const testimonials = [
    {
      author: 'João CEO',
      company: 'Tech Startup',
      text: 'Transformou completamente nossa presença digital.',
      rating: 5,
      avatar: '/avatars/1.jpg',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600">
      <Carousel>
        {testimonials.map((test) => (
          <TestimonialCard key={test.author} {...test} />
        ))}
      </Carousel>
    </section>
  );
}
```

---

### 2. **Before/After Slider**

```tsx
// src/components/ui/BeforeAfterSlider.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function BeforeAfterSlider({ before, after, alt }) {
  const [slider, setSlider] = useState(50);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-xl">
      <img src={before} alt={alt} className="absolute w-full h-full object-cover" />
      <motion.div
        style={{ width: `${slider}%` }}
        className="absolute inset-0 overflow-hidden"
      >
        <img src={after} alt={`${alt} after`} className="w-screen h-full object-cover" />
      </motion.div>

      <input
        type="range"
        min="0"
        max="100"
        value={slider}
        onChange={(e) => setSlider(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-col-resize z-10"
      />

      <div
        style={{ left: `${slider}%` }}
        className="absolute top-0 bottom-0 w-1 bg-white translate-x-[-50%]"
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center">
          <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </div>
      </div>
    </div>
  );
}
```

---

### 3. **Timeline / Processo**

```tsx
// src/components/sections/ProcessSection.tsx
export function ProcessSection() {
  const steps = [
    { number: 1, title: 'Discovery', description: 'Entender sua visão' },
    { number: 2, title: 'Design', description: 'Criar conceito premium' },
    { number: 3, title: 'Development', description: 'Construir com perfeição' },
    { number: 4, title: 'Launch', description: 'Colocar no ar' },
  ];

  return (
    <section className="py-24">
      <div className="relative">
        {/* Linha conectando */}
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 to-purple-600" />

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-16 h-16 bg-white border-4 border-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold text-indigo-600 mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="font-bold text-lg mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

---

### 4. **Pricing / Planos**

```tsx
// src/components/sections/PricingSection.tsx
export function PricingSection() {
  const plans = [
    {
      name: 'Starter',
      price: '5k',
      features: ['Landing page', 'SEO básico'],
    },
    {
      name: 'Premium',
      price: '15k',
      features: ['Full-stack web', 'Animações', 'Analytics'],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      features: ['Tudo + IA', 'Suporte 24/7', 'Manutenção'],
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <motion.div
            key={plan.name}
            whileHover={{ y: -10 }}
            className={`p-8 rounded-2xl transition-all ${
              plan.highlighted
                ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-2xl'
                : 'bg-white border border-gray-200'
            }`}
          >
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className={`text-4xl font-black mb-6 ${!plan.highlighted && 'text-indigo-600'}`}>
              ${plan.price}
            </p>
            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <button
              className={`w-full py-3 rounded-lg font-bold transition-all ${
                plan.highlighted
                  ? 'bg-white text-indigo-600 hover:bg-white/90'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              Escolher plano
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

---

### 5. **FAQ / Acordeão**

```tsx
// src/components/sections/FAQSection.tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const faqs = [
    {
      id: 'q1',
      question: 'Quanto tempo leva um projeto?',
      answer: 'Entre 2-8 semanas, dependendo da complexidade.',
    },
    {
      id: 'q2',
      question: 'Vocês fazem manutenção?',
      answer: 'Sim! Oferecemos pacotes de suporte contínuo.',
    },
  ];

  return (
    <section className="py-24">
      <div className="max-w-2xl mx-auto space-y-4">
        {faqs.map((faq) => (
          <motion.div
            key={faq.id}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
              className="w-full p-6 flex justify-between items-center hover:bg-gray-50"
            >
              <span className="font-bold text-lg">{faq.question}</span>
              <motion.div
                animate={{ rotate: openId === faq.id ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                ↓
              </motion.div>
            </button>

            <AnimatePresence>
              {openId === faq.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-6 pb-6 border-t border-gray-200"
                >
                  {faq.answer}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
```

---

### 6. **Newsletter CTA**

```tsx
// src/components/sections/NewsletterSection.tsx
'use client';

import { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');

  return (
    <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">
          Insights sobre Web & IA
        </h2>
        <p className="text-white/80 mb-8">
          Receba artigos, dicas e estudos de caso direto no seu email.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            // Integrar com Mailchimp, ConvertKit, etc
            console.log('Subscribe:', email);
          }}
          className="flex gap-2"
        >
          <input
            type="email"
            placeholder="seu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-6 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 border border-white/30 focus:outline-none focus:border-white"
          />
          <button
            type="submit"
            className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-lg hover:bg-white/90 transition-all"
          >
            Inscrever
          </button>
        </form>
      </div>
    </section>
  );
}
```

---

## 📊 Checklist de Implementação

### Frame Sequences:
- [ ] Criar/renderizar 100-120 frames em Blender/Midjourney
- [ ] Otimizar imagens (JPG 80%, redimensionar para 1920x1080)
- [ ] Colocar em `public/frames/hero-sequence/`
- [ ] Copiar código do frame sequence acima
- [ ] Testar preload bar
- [ ] Testar scroll responsivo em mobile

### Projetos:
- [ ] Adicionar projetos em `portfolio-data.ts`
- [ ] Ou integrar Supabase/Firebase
- [ ] Criar assets (screenshots/videos)
- [ ] Testar layout responsivo

### Componentes Novos:
- [ ] Galeria
- [ ] Testimonials
- [ ] Pricing
- [ ] FAQ
- [ ] Newsletter
- [ ] Timeline/Processo

---

## 🚀 Deploy & Performance

Antes de publicar:

```bash
# Build otimizado
npm run build

# Verificar tamanho
npm run analyze

# Testar performance
npm run lighthouse
```

---

## 📚 Referências

- [Framer Motion Docs](https://www.framer.com/motion/)
- [Blender Rendering](https://docs.blender.org/manual/en/latest/render/)
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [Lenis Smooth Scroll](https://github.com/studio-freight/lenis)

---

**Dúvidas? Revise o código e execute passo a passo!** 🎉
