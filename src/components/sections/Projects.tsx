"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/index";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

export type P = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  tags: string[];
  category: string;
  liveUrl: string;
  githubUrl?: string;
  year: string;
  status: string;
};

function Card({ p, i, total }: { p: P; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, i === total - 1 ? 1 : 0.92]);
  const num = String(i + 1).padStart(2, "0");

  return (
    <div ref={ref} className="sticky" style={{ top: `${88 + i * 18}px` }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="grid overflow-hidden rounded-2xl border border-gold/20 bg-ink-3 shadow-[0_30px_80px_rgba(0,0,0,0.6)] md:min-h-[min(380px,56vh)] md:grid-cols-2"
      >
        {/* visual */}
        <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br from-gold/25 via-ink-4 to-ink-3">
          <span className="absolute -left-2 -top-6 select-none font-display text-[8rem] font-semibold leading-none text-gold/10">
            {num}
          </span>
          <div className="relative text-center">
            <p className="font-display text-3xl font-semibold text-gold sm:text-4xl">{p.category}</p>
            <p className="mt-2 text-sm text-ivory/50">
              {p.highlights ? p.liveUrl.replace("https://", "").replace(/\/$/, "") : `${p.year} · ${p.status}`}
            </p>
          </div>
        </div>

        {/* details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-gold">Project {num}</p>
            <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{p.title}</h3>
            <p className="mt-1 text-ivory/50">{p.subtitle}</p>
            <p className="mt-4 text-sm leading-relaxed text-ivory/70">{p.description}</p>
            {p.highlights && (
            <ul className="mt-4 space-y-1.5 text-sm text-ivory/80">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className="text-gold">–</span> {h}
                </li>
              ))}
            </ul>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full bg-ivory/5 px-3 py-1 text-xs text-ivory/70">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-gold !py-3">
              Visit site <ArrowUpRight size={16} />
            </a>
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-line !py-3 text-ivory">
                <Github size={16} /> Code
              </a>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectSection({
  id,
  z,
  theme,
  label,
  heading,
  items,
}: {
  id: string;
  z: number;
  theme: "dark" | "dark2";
  label: string;
  heading: React.ReactNode;
  items: P[];
}) {
  return (
    <Panel id={id} theme={theme} z={z}>
      <Reveal>
        <p className="eyebrow">{label}</p>
        <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">{heading}</h2>
      </Reveal>
      <div className="mt-10 space-y-10 pb-10 lg:mt-[5vh]">
        {items.map((p, i) => (
          <Card key={p.id} p={p} i={i} total={items.length} />
        ))}
      </div>
    </Panel>
  );
}

export default function Projects() {
  return (
    <ProjectSection
      id="projects"
      z={5}
      theme="dark2"
      label="Projects"
      heading={<>Personal <span className="text-gold">projects</span></>}
      items={projects}
    />
  );
}
