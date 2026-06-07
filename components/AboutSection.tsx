'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Sparkles, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { SectionShell } from './ui/section-shell';
import { SurfaceCard } from './ui/surface-card';

const focusAreas = [
  'Experiências web modernas com personalidade visual',
  'Backends, autenticação, bancos relacionais e integrações',
  'Automação, ferramentas úteis e fluxos apoiados por IA',
  'Projetos pensados para crescer além da interface',
];

export default function AboutSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();

  const resumePortuguese = process.env.NEXT_PUBLIC_RESUME_PT;
  const resumeEnglish = process.env.NEXT_PUBLIC_RESUME_EN;

  const toggleModal = () => setIsModalOpen((prev) => !prev);

  return (
    <section className="bg-zinc-950 py-20">
      <SectionShell>
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <SurfaceCard variant="editorial" className="p-8 backdrop-blur md:p-10">
              <p className="type-eyebrow mb-3 tracking-[0.28em]">Sobre mim</p>
              <h2 className="mb-6 text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">{t('about.role')}</h2>
              <p className="type-body-lg mb-6">{t('about.summary')}</p>
              <p className="type-body mb-6">{t('about.journey')}</p>
              <p className="type-body">{t('about.closing')}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={toggleModal}
                  className="inline-flex items-center gap-2 rounded-full border border-white bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
                >
                  <FileText className="h-4 w-4" />
                  Currículo
                </button>
                <a
                  href="https://github.com/lanroo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08]"
                >
                  GitHub
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </SurfaceCard>
          </motion.div>

          <div className="grid gap-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.08 }}
              className="p-8 md:p-10"
            >
              <SurfaceCard variant="panel" className="p-8 md:p-10">
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-zinc-200">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Meu foco hoje</h3>
                </div>
                <div className="grid gap-3">
                  {focusAreas.map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.06 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 text-sm leading-7 text-zinc-300"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </SurfaceCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.12 }}
              className="p-8 md:p-10"
            >
              <SurfaceCard variant="editorial" className="bg-gradient-to-br from-zinc-900 to-black p-8 md:p-10">
                <p className="type-eyebrow mb-3 tracking-[0.28em]">Atualmente</p>
                <div className="space-y-4">
                  {(t('about.currentProjects', { returnObjects: true }) as Array<{
                    icon: string;
                    description: string;
                  }>).map((item) => (
                    <div
                      key={item.description}
                      className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <p className="leading-7 text-zinc-300">{item.description}</p>
                    </div>
                  ))}
                </div>
              </SurfaceCard>
            </motion.div>
          </div>
        </div>
      </SectionShell>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="relative w-[92%] max-w-md rounded-[2rem] border border-white/10 bg-zinc-950 p-6 shadow-2xl">
            <button
              onClick={toggleModal}
              className="absolute right-4 top-4 rounded-full border border-white/10 p-2 text-zinc-400 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="mb-2 text-xl font-semibold text-white">Escolha o formato</h3>
            <p className="mb-6 text-sm leading-6 text-zinc-400">
              Abra a versão do currículo que fizer mais sentido para o contexto.
            </p>
            <div className="grid gap-3">
              <a
                href={resumePortuguese}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white bg-white px-4 py-3 text-center text-sm font-medium text-black transition-colors hover:bg-zinc-200"
              >
                Currículo em Português
              </a>
              <a
                href={resumeEnglish}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-white/[0.08]"
              >
                Resume in English
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
