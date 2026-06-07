'use client';

import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FaGithub, FaGlobe } from 'react-icons/fa';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { PillTag } from '@/components/ui/pill-tag';
import { SurfaceCard } from '@/components/ui/surface-card';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  index: number;
}

export default function ProjectCard({
  title,
  description,
  image,
  tags,
  githubUrl,
  liveUrl,
  index,
}: ProjectCardProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <SurfaceCard className="group flex h-full flex-col overflow-hidden text-zinc-100 shadow-[0_18px_60px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_24px_80px_rgba(0,0,0,0.38)]">
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        </div>
        <CardContent className="p-6 flex-grow">
          <h3 className="mb-3 text-xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
          <p className="type-body mb-5 line-clamp-3">{description}</p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag) => (
              <PillTag key={tag} className="py-1">
                {tag}
              </PillTag>
            ))}
          </div>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex gap-4 mt-auto">
          <Button variant="outline" size="sm" className="border-white/10 bg-white/[0.03] text-zinc-200 hover:bg-white/[0.08] hover:text-white" asChild>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <FaGithub className="mr-2 h-4 w-4" /> GitHub
            </a>
          </Button>
          {liveUrl && (
            <Button variant="outline" size="sm" className="border-white/10 bg-white/[0.03] text-zinc-200 hover:bg-white hover:text-black" asChild>
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                <FaGlobe className="mr-2 h-4 w-4" /> Acessar site
              </a>
            </Button>
          )}
        </CardFooter>
      </SurfaceCard>
    </motion.div>
  );
}
