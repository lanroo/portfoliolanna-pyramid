'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Code2,
  Layers3,
  ServerCog,
  Smartphone,
} from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import ProjectCard from '@/components/ProjectCard';
import TechStack from '@/components/TechStack';
import Footer from '@/components/Footer';
import AboutSection from '@/components/AboutSection';
import PageIndicator from '@/components/PageIndicator';
import { PillTag } from '@/components/ui/pill-tag';
import { SectionShell } from '@/components/ui/section-shell';

const featuredProjects = [
  {
    title: 'Dashboard Cybersecurity',
    description:
      'Painel interativo para monitoramento de segurança cibernética com foco em leitura operacional, alertas e visualização em tempo real.',
    image:
      'https://res.cloudinary.com/dggewyuon/image/upload/v1738772029/video983_kwkyc2.gif',
    tags: ['React', 'TypeScript', 'Tailwind', 'FastAPI', 'PostgreSQL'],
    githubUrl: 'https://github.com/lanroo',
  },
  {
    title: 'Plataforma de Recrutamento',
    description:
      'Solução fullstack para processos seletivos, centralizando vagas, análise de perfis e experiência de candidatura mais fluida.',
    image:
      'https://res.cloudinary.com/dggewyuon/image/upload/v1738973474/Captura_de_tela_2025-02-07_211312_ms6hxf.png',
    tags: ['React', 'Node.js', 'Prisma', 'PostgreSQL', 'Docker'],
    githubUrl: 'https://github.com/lanroo',
  },
  {
    title: 'Madil Carreiras',
    description:
      'Plataforma de carreiras responsiva com foco em experiência do usuário, conversão e apresentação clara de oportunidades.',
    image:
      'https://res.cloudinary.com/dggewyuon/image/upload/v1734522046/8_083740_brij6d.png',
    tags: ['React', 'Tailwind', 'Vite'],
    githubUrl: 'https://github.com/lanroo/madilcarreiras',
    liveUrl: 'https://madilcarreiras.vercel.app/',
  },
  {
    title: 'ATEST Engenharia',
    description:
      'Website institucional moderno para empresa de engenharia e segurança do trabalho com foco em clareza, confiança e contato.',
    image:
      'https://res.cloudinary.com/dggewyuon/image/upload/v1734531416/25_iwfkxr.png',
    tags: ['React', 'TypeScript', 'Tailwind'],
    githubUrl: 'https://github.com/lanroo/atest',
    liveUrl: 'https://atest-tawny.vercel.app/',
  },
  {
    title: 'Automação para WhatsApp',
    description:
      'Projeto de automação com backend em Python para fluxos repetitivos, integração prática e operação assistida por Selenium.',
    image:
      'https://blog.meugrupo.vip/wp-content/uploads/2022/11/WhatsApp-Automation-for-WordPress-1024x536.png',
    tags: ['Python', 'Flask', 'Docker', 'Selenium'],
    githubUrl: 'https://github.com/lanroo/wppautomation',
  },
  {
    title: 'Downloader Web',
    description:
      'Ferramenta fullstack para download e manipulação de mídia com foco em fluxo simples, backend robusto e utilidade real.',
    image:
      'https://res.cloudinary.com/dggewyuon/image/upload/v1732902116/downloader_yenh1y.png',
    tags: ['Python', 'Flask', 'Socket.IO', 'Bootstrap'],
    githubUrl: 'https://github.com/lanroo/downloadering',
  },
];

const specialties = [
  {
    icon: <Layers3 className="h-5 w-5" />,
    title: 'Frontend com presença',
    description:
      'Interfaces modernas, componentes reutilizáveis, motion bem pensado e experiência visual que ajuda produto a se destacar.',
  },
  {
    icon: <ServerCog className="h-5 w-5" />,
    title: 'Backend que sustenta produto',
    description:
      'APIs, autenticação, bancos relacionais, integrações e arquitetura para transformar ideia bonita em sistema funcional.',
  },
  {
    icon: <Bot className="h-5 w-5" />,
    title: 'Automação e IA aplicada',
    description:
      'Fluxos automatizados, ferramentas úteis e experiências assistidas por IA voltadas para resolver problema de verdade.',
  },
  {
    icon: <Smartphone className="h-5 w-5" />,
    title: 'Olhar cross-platform',
    description:
      'Além do web, também construo soluções com mentalidade mobile e adapto experiências para diferentes contextos de uso.',
  },
];

const highlights = [
  {
    label: 'Stack atual',
    value: 'Fullstack',
    description: 'Frontend, backend, banco, cloud e automação no mesmo repertório.',
  },
  {
    label: 'Foco',
    value: 'Produtos reais',
    description: 'Projetos que unem experiência visual, operação e impacto de negócio.',
  },
  {
    label: 'Estilo',
    value: 'Código + Design',
    description: 'Construção técnica com forte preocupação estética e narrativa.',
  },
];

export default function Home() {
  const connectedHighlights = highlights.slice(1);

  return (
    <main className="min-h-screen bg-background text-white">
      <PageIndicator />
      <section id="home">
        <HeroSection />
      </section>

      <section className="border-y border-white/10 bg-black/40 py-12">
        <SectionShell className="relative overflow-hidden py-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(244,231,161,0.05),transparent_22%),radial-gradient(circle_at_72%_62%,rgba(255,255,255,0.03),transparent_28%)]" />

          <svg
            aria-hidden
            viewBox="0 0 1200 520"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <defs>
              <linearGradient id="mainFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(244,231,161,0.8)" />
                <stop offset="45%" stopColor="rgba(255,255,255,0.32)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.06)" />
              </linearGradient>
            </defs>

            <motion.path
              d="M 40 72 H 268 L 344 86 H 782"
              fill="none"
              stroke="url(#mainFlow)"
              strokeWidth="1.25"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 40 72 V 140"
              fill="none"
              stroke="url(#mainFlow)"
              strokeWidth="0.95"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.45 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.42, delay: 0.08, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 96 404 H 214 L 276 432"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="0.95"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.5 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.48, delay: 0.18, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 782 92 V 134 H 900 V 178 H 1116"
              fill="none"
              stroke="rgba(244,231,161,0.78)"
              strokeWidth="1.2"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.9 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, delay: 0.14, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 782 92 H 960 V 324 H 1116"
              fill="none"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.68 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.68, delay: 0.18, ease: 'easeInOut' }}
            />
            <circle cx="782" cy="92" r="5" fill="rgba(244,231,161,0.18)" stroke="rgba(244,231,161,0.78)" />
            <circle cx="900" cy="134" r="4.5" fill="rgba(244,231,161,0.12)" stroke="rgba(244,231,161,0.65)" />
            <circle cx="1116" cy="178" r="6" fill="rgba(244,231,161,0.16)" stroke="rgba(255,255,255,0.42)" />
            <circle cx="960" cy="324" r="4" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" />
            <circle cx="1116" cy="324" r="5.5" fill="rgba(255,255,255,0.1)" stroke="rgba(244,231,161,0.36)" />
          </svg>

          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="relative px-4 pb-10 pt-10 lg:px-0 lg:pb-12 lg:pl-16 lg:pr-10 lg:pt-16"
            >
              <div className="absolute left-0 top-5 h-px w-14 bg-gradient-to-r from-[#f4e7a1]/80 via-white/60 to-transparent lg:w-20" />
              <div className="absolute left-0 top-5 h-14 w-px bg-gradient-to-b from-white/60 to-transparent" />
              <p className="type-eyebrow mb-5 tracking-[0.42em]">Quem eu sou hoje</p>
              <div className="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
                <div>
                  <div className="text-[clamp(3rem,8vw,6rem)] font-semibold leading-none text-white">
                    Full
                  </div>
                  <div className="mt-1 text-[clamp(3rem,8vw,6rem)] font-semibold leading-none text-zinc-600">
                    stack
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="type-body-lg max-w-xl">
                    Eu não atuo só na interface. Minha entrega passa por frontend,
                    backend, dados, automação e decisões de produto que deixam o
                    sistema mais forte como um todo.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <PillTag tone="muted">Frontend</PillTag>
                    <PillTag tone="muted">Backend</PillTag>
                    <PillTag tone="muted">Data</PillTag>
                    <PillTag tone="muted">Automation</PillTag>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="relative grid gap-10 px-4 pb-8 lg:px-0 lg:pb-10 lg:pt-24">
              <div className="absolute left-4 top-0 h-px w-24 bg-gradient-to-r from-white/30 to-transparent lg:hidden" />
              <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[#f4e7a1]/50 via-white/20 to-transparent lg:hidden" />

              {connectedHighlights.map((item, index) => (
                <motion.article
                  key={item.label}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`relative pl-14 ${
                    index === 0 ? 'lg:ml-10 lg:pt-4' : 'lg:ml-24 lg:pt-2'
                  }`}
                >
                  <div
                    className={`absolute left-0 top-6 h-px ${
                      index === 0 ? 'w-8 lg:w-12' : 'w-8 lg:w-[4rem]'
                    } ${index === 0 ? 'bg-[#f4e7a1]/70' : 'bg-white/28'}`}
                  />
                  <div className={`absolute left-0 top-6 h-10 w-px ${index === 0 ? 'bg-[#f4e7a1]/28' : 'bg-white/18'}`} />
                  <div
                    className={`absolute left-[-3px] top-[20px] rounded-full ${
                      index === 0
                        ? 'border border-[#f4e7a1]/70 bg-[#f4e7a1]/20'
                        : 'border border-white/40 bg-white/10'
                    }`}
                    style={{ width: 10, height: 10 }}
                  />

                  <div className="relative z-10 max-w-[22rem] lg:max-w-[20rem]">
                    <p className={`type-eyebrow mb-3 ${index === 0 ? 'text-[#f4e7a1]' : 'text-zinc-500'}`}>
                      {item.label}
                    </p>
                    <h2 className="mb-2 text-2xl font-semibold text-white">{item.value}</h2>
                    <p className="type-body max-w-sm text-zinc-300">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </SectionShell>
      </section>

      <section id="about">
        <AboutSection />
      </section>

      <section className="bg-gradient-to-b from-zinc-950 to-black py-20">
        <SectionShell>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <p className="type-eyebrow mb-3">Como eu construo</p>
            <h2 className="type-section-title mb-4">Do conceito visual ao sistema em produção</h2>
            <p className="type-body-lg text-zinc-400">
              Hoje meu trabalho não cabe só em landing pages. Eu desenho experiências,
              implemento interfaces, organizo dados, construo backends e automatizo
              partes do processo quando isso acelera produto e operação.
            </p>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {specialties.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group rounded-3xl border border-white/10 bg-zinc-900/55 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-zinc-900"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-zinc-100">
                  {item.icon}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-7 text-zinc-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </SectionShell>
      </section>

      <section id="tech-stack">
        <TechStack />
      </section>

      <section id="projects" className="bg-black py-20">
        <SectionShell>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-12 max-w-3xl text-center"
          >
            <p className="type-eyebrow mb-3 inline-flex items-center gap-2">
              <BriefcaseBusiness className="h-4 w-4" />
              Projetos selecionados
            </p>
            <h2 className="type-section-title mb-4">Uma vitrine mais alinhada com quem eu sou hoje</h2>
            <p className="type-body-lg text-zinc-400">
              Escolhi trabalhos que mostram melhor a combinação que mais gosto:
              experiência visual forte, lógica de produto, backend sólido e entrega
              com stack moderna.
            </p>
          </motion.div>

          <div className="mb-10 grid gap-4 md:grid-cols-3">
            {[
              'Frontend com identidade própria',
              'Backends e integrações para casos reais',
              'Projetos que transitam entre web, automação e produto',
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm text-zinc-300"
              >
                <ArrowUpRight className="h-4 w-4 text-zinc-500" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                description={project.description}
                image={project.image}
                tags={project.tags}
                githubUrl={project.githubUrl}
                liveUrl={project.liveUrl}
                index={index}
              />
            ))}
          </div>
        </SectionShell>
      </section>

      <section className="border-t border-white/10 bg-zinc-950 py-20">
        <SectionShell>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent p-8 text-center md:p-12"
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/40 text-white">
              <Code2 className="h-6 w-6" />
            </div>
            <p className="type-eyebrow mb-3">Próximo nível</p>
            <h2 className="mb-4 text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
              Estou atualizando este portfólio para refletir melhor minha fase atual
            </h2>
            <p className="type-body-lg mx-auto max-w-2xl text-zinc-400">
              Mais projetos fullstack, mais profundidade técnica e uma curadoria que
              represente melhor o tipo de produto que eu quero construir daqui para
              frente.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-zinc-400">
              <PillTag>Fullstack</PillTag>
              <PillTag>Mobile-ready</PillTag>
              <PillTag>Backend-driven</PillTag>
              <PillTag>Creative systems</PillTag>
              <PillTag>Automation & AI</PillTag>
              <PillTag>Product thinking</PillTag>
            </div>
          </motion.div>
        </SectionShell>
      </section>

      <Footer />
    </main>
  );
}
