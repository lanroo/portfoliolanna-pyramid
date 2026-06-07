import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSelenium,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import { SectionShell } from './ui/section-shell';
import { SurfaceCard } from './ui/surface-card';

interface TechItem {
  name: string;
  icon: JSX.Element;
  color: string;
  category: 'frontend' | 'backend' | 'data' | 'tooling';
}

const techStack: TechItem[] = [
  { name: 'React', icon: <SiReact />, color: '#61DAFB', category: 'frontend' },
  { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff', category: 'frontend' },
  { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6', category: 'frontend' },
  { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E', category: 'frontend' },
  { name: 'Tailwind', icon: <SiTailwindcss />, color: '#38B2AC', category: 'frontend' },
  { name: 'Redux', icon: <SiRedux />, color: '#764ABC', category: 'frontend' },
  { name: 'React Query', icon: <SiReactquery />, color: '#FF4154', category: 'frontend' },
  { name: 'Vite', icon: <SiVite />, color: '#646CFF', category: 'frontend' },
  { name: 'Three.js', icon: <SiThreedotjs />, color: '#FFFFFF', category: 'frontend' },
  { name: 'Node.js', icon: <SiNodedotjs />, color: '#5FA04E', category: 'backend' },
  { name: 'Express', icon: <SiExpress />, color: '#ffffff', category: 'backend' },
  { name: 'NestJS', icon: <SiNestjs />, color: '#E0234E', category: 'backend' },
  { name: 'Python', icon: <SiPython />, color: '#3776AB', category: 'backend' },
  { name: 'Flask', icon: <SiFlask />, color: '#ffffff', category: 'backend' },
  { name: 'FastAPI', icon: <SiFastapi />, color: '#009688', category: 'backend' },
  { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791', category: 'data' },
  { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248', category: 'data' },
  { name: 'Prisma', icon: <SiPrisma />, color: '#dac497', category: 'data' },
  { name: 'Supabase', icon: <SiSupabase />, color: '#3FCF8E', category: 'data' },
  { name: 'Firebase', icon: <SiFirebase />, color: '#FFCA28', category: 'data' },
  { name: 'Docker', icon: <SiDocker />, color: '#2496ED', category: 'tooling' },
  { name: 'Selenium', icon: <SiSelenium />, color: '#43B02A', category: 'tooling' },
];

const categoryCopy = [
  {
    title: 'Frontend',
    text: 'Experiências ricas, performáticas e com personalidade visual.',
  },
  {
    title: 'Backend',
    text: 'APIs, regras de negócio, integrações e estrutura para crescer.',
  },
  {
    title: 'Data',
    text: 'Modelagem, persistência e camadas de acesso pensadas para produto.',
  },
  {
    title: 'Tooling',
    text: 'Automação, deploy e ferramentas que deixam a entrega mais forte.',
  },
];

export default function TechStack() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(techStack.length / itemsPerPage);

  let currentTechnologies = techStack.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  if (currentTechnologies.length < itemsPerPage) {
    const placeholders = Array(itemsPerPage - currentTechnologies.length).fill(null);
    currentTechnologies = [...currentTechnologies, ...placeholders];
  }

  const nextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(nextPage, 4500);
    }
    return () => clearInterval(interval);
  }, [currentPage, isAutoPlaying]);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black to-zinc-950 py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05),transparent_42%)]" />

      <SectionShell>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center"
        >
          <p className="type-eyebrow mb-3">Stack atual</p>
          <h2 className="type-section-title mb-4">Tecnologias que sustentam meu trabalho hoje</h2>
          <p className="type-body-lg text-zinc-400">
            A parte visual é importante para mim, mas ela vem junto com backend,
            banco, automação e ferramentas que ajudam produto a funcionar de verdade.
          </p>
        </motion.div>

        <div className="mb-10 grid gap-4 md:grid-cols-4">
          {categoryCopy.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <SurfaceCard variant="panel" className="p-5">
                <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-zinc-200">
                  {item.title}
                </h3>
                <p className="type-body">{item.text}</p>
              </SurfaceCard>
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center">
            <button
              onClick={() => {
                prevPage();
                setIsAutoPlaying(false);
              }}
              className="group -ml-2 p-3 focus:outline-none"
              aria-label="Previous page"
            >
              <div className="rounded-full border border-white/10 bg-white/5 p-2 transition-all duration-200 group-hover:bg-white/10">
                <ChevronLeft className="h-5 w-5 text-white" />
              </div>
            </button>
          </div>

          <div className="overflow-hidden px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6"
              >
                {currentTechnologies.map((tech, index) =>
                  tech ? (
                    <motion.div
                      key={tech.name}
                      initial={{ opacity: 0, scale: 0.86 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.06 }}
                      className="group relative flex flex-col items-center rounded-3xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                    >
                      <div
                        className="mb-4 text-4xl transition-transform duration-300 group-hover:scale-110"
                        style={{ color: tech.color }}
                      >
                        {tech.icon}
                      </div>
                      <p className="text-sm font-medium text-zinc-200">{tech.name}</p>
                      <span className="mt-2 rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                        {tech.category}
                      </span>
                    </motion.div>
                  ) : (
                    <div
                      key={`placeholder-${index}`}
                      className="rounded-3xl border border-white/5 bg-white/[0.02] p-6"
                    />
                  )
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute inset-y-0 right-0 flex items-center">
            <button
              onClick={() => {
                nextPage();
                setIsAutoPlaying(false);
              }}
              className="group -mr-2 p-3 focus:outline-none"
              aria-label="Next page"
            >
              <div className="rounded-full border border-white/10 bg-white/5 p-2 transition-all duration-200 group-hover:bg-white/10">
                <ChevronRight className="h-5 w-5 text-white" />
              </div>
            </button>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentPage(index);
                setIsAutoPlaying(false);
              }}
              className={`h-2 w-2 rounded-full transition-all duration-300 ${
                currentPage === index ? 'scale-125 bg-white' : 'bg-white/25 hover:bg-white/45'
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </SectionShell>
    </section>
  );
}
