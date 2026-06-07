"use client";

import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Edges, Float, OrbitControls } from "@react-three/drei";
import { ArrowDownRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { useEffect, useState, useCallback } from "react";
import ScrollIndicator from "./ScrollIndicator";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { PillTag } from "@/components/ui/pill-tag";
import { SectionShell } from "@/components/ui/section-shell";

function Pyramid() {
  return (
    <Float speed={2.2} rotationIntensity={0.4} floatIntensity={0.9}>
      <mesh rotation={[0, 0.7, 0]}>
        <coneGeometry args={[2.15, 2.2, 4]} />
        <meshStandardMaterial color="#070707" metalness={0.5} roughness={0.35} />
        <Edges>
          <lineBasicMaterial color="#d4d4d8" />
        </Edges>
      </mesh>
    </Float>
  );
}

const heroTags = [
  "Fullstack Developer",
  "Creative Technologist",
  "Frontend + Backend",
  "Automation & AI",
];

export default function HeroSection() {
  const { t } = useTranslation();
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const fullText = t("hero.role");

  const animateText = useCallback(() => {
    const typeSpeed = isDeleting ? 45 : 85;

    if (!isDeleting && displayText === fullText) {
      setTimeout(() => setIsDeleting(true), 1800);
      return;
    }

    if (isDeleting && displayText === "") {
      setTimeout(() => setIsDeleting(false), 700);
      return;
    }

    const nextText = isDeleting
      ? displayText.slice(0, -1)
      : fullText.slice(0, displayText.length + 1);

    const timeout = setTimeout(() => {
      setDisplayText(nextText);
    }, typeSpeed);

    return () => clearTimeout(timeout);
  }, [displayText, fullText, isDeleting]);

  useEffect(() => {
    const timeout = animateText();
    return () => {
      if (timeout) timeout();
    };
  }, [animateText]);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(100,116,139,0.16),transparent_28%),linear-gradient(180deg,#0a0a0a_0%,#050505_48%,#000_100%)]">
      <LanguageSwitcher />

      <div className="absolute inset-0 opacity-40">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px]" />
        <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-white/[0.05] blur-[120px]" />
      </div>

      <SectionShell className="relative z-10 grid gap-12 py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="type-eyebrow mb-5 tracking-[0.35em]"
          >
            Ylanna Almeida
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="text-4xl font-semibold leading-[1.02] text-white md:text-6xl xl:text-7xl"
          >
            Eu construo produtos com
            <span className="mt-3 block text-zinc-400">identidade visual, lógica e entrega.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-6 text-2xl font-semibold text-white md:text-3xl"
          >
            <span className="text-zinc-500">Hoje eu atuo como</span>{" "}
            <span className="inline-flex items-center gap-2 text-zinc-100">
              {displayText}
              <span className="inline-block h-[1.1em] w-[3px] animate-[blink_1s_steps(1)_infinite] bg-zinc-300" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="type-body-lg mt-8 max-w-2xl text-zinc-400 md:text-xl"
          >
            {t("hero.description")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {heroTags.map((tag) => (
              <PillTag key={tag}>{tag}</PillTag>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            <Button
              size="lg"
              className="rounded-full border border-white bg-white px-6 text-black hover:bg-zinc-200"
              asChild
            >
              <a href="#projects">
                Ver projetos
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-white/15 bg-white/[0.03] px-6 text-white hover:bg-white/[0.08]"
              asChild
            >
              <a href="mailto:yladacz@gmail.com">
                <FaEnvelope className="mr-2 h-4 w-4" />
                Vamos conversar
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-5 text-sm text-zinc-400"
          >
            <a
              href="https://github.com/lanroo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <FaGithub className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yladacs/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <FaLinkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href="mailto:yladacz@gmail.com"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <FaEnvelope className="h-4 w-4" />
              E-mail
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="relative mx-auto flex h-[420px] w-full max-w-[480px] items-center justify-center"
        >
          <div className="absolute inset-0 rounded-[2rem] border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent backdrop-blur-sm" />
          <div className="absolute inset-8 rounded-[1.6rem] border border-white/10 bg-black/30" />
          <div className="relative h-full w-full p-6">
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
              <ambientLight intensity={0.85} />
              <directionalLight position={[3, 4, 3]} intensity={1.6} />
              <pointLight position={[-3, -2, 2]} intensity={1.1} color="#9ca3af" />
              <Pyramid />
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.8} />
            </Canvas>
          </div>
          <div className="pointer-events-none absolute bottom-7 left-7 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-xs uppercase tracking-[0.25em] text-zinc-400">
            3D Signature
          </div>
        </motion.div>
      </SectionShell>

      <ScrollIndicator />
    </section>
  );
}
