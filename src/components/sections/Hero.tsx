"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDownRight, Briefcase, Download, Github, Instagram, Linkedin, MapPin } from "lucide-react";
import { personalInfo, socialLinks, stats } from "@/data/index";
import Marquee from "@/components/ui/Marquee";

const socialIcons: Record<string, React.ReactNode> = {
  linkedin: <Linkedin size={14} />,
  github: <Github size={14} />,
  instagram: <Instagram size={14} />,
};

const line = {
  hidden: { y: "110%" },
  show: (i: number) => ({
    y: 0,
    transition: { delay: 2 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden bg-ink lg:sticky lg:top-0 lg:h-screen"
      style={{ zIndex: 1 }}
    >

      <div className="relative z-10 mx-auto grid w-full max-w-7xl min-h-0 flex-1 items-center gap-8 px-5 pb-6 pt-28 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:px-12 lg:pt-24">
        <motion.div style={{ y: textY }}>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="eyebrow mb-3 lg:mb-[2vh]"
          >
            {personalInfo.title}
          </motion.p>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl lg:text-[clamp(2.5rem,min(5.5vw,10vh),4.75rem)]">
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" variants={line} custom={0} initial="hidden" animate="show">
                Jayrajsinh
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span className="block" variants={line} custom={1} initial="hidden" animate="show">
                Jadav
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 0.8 }}
            className="mt-4 max-w-lg text-sm sm:text-base lg:mt-[2.5vh] leading-relaxed text-ivory/65"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.8 }}
            className="mt-6 flex flex-wrap items-center gap-3 lg:mt-[4vh]"
          >
            <a href="#projects" className="btn-gold">
              View my work <ArrowDownRight size={18} />
            </a>
            <a href={personalInfo.resumeLink} download className="btn-line text-ivory">
              <Download size={16} /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.8 }}
            className="mt-6 hidden max-w-xl border-t border-ivory/10 pt-5 sm:block lg:mt-[4vh] lg:pt-[2.5vh]"
          >
            <div className="grid grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-semibold lg:text-3xl">
                    {s.value}
                    <span className="text-gold">{s.suffix}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-ivory/50">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 lg:mt-[2.5vh]">
              <div className="flex flex-wrap gap-2">
                {["React.js", "Next.js", "TypeScript", "Tailwind"].map((t) => (
                  <span key={t} className="rounded-full border border-ivory/15 px-3 py-1 text-xs text-ivory/70">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.platform}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
                  >
                    {socialIcons[s.icon]}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-[280px] lg:ml-auto lg:mr-6 lg:h-[min(62vh,560px)] lg:w-auto lg:max-w-none"
        >
          <div className="absolute -inset-3 rounded-t-full border border-gold/30" />
          <div className="relative h-full w-full overflow-hidden rounded-t-full bg-ink-3">
            <motion.img
              style={{ y: imgY }}
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="h-[115%] w-full object-cover grayscale-[30%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
          </div>
          <div className="absolute -left-4 bottom-10 flex items-center gap-2 rounded-full border border-gold/30 bg-ink/80 px-4 py-2 text-xs backdrop-blur-md sm:-left-8">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to work
          </div>
          <div className="absolute -right-2 top-12 flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold text-ink sm:-right-6">
            <MapPin size={13} /> Ahmedabad
          </div>
          <div className="absolute -bottom-3 right-0 hidden items-center gap-3 rounded-xl border border-gold/25 bg-ink-2/90 px-4 py-3 backdrop-blur-md sm:flex lg:-right-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/15 text-gold">
              <Briefcase size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-[11px] text-ivory/50">Currently at</p>
              <p className="text-sm font-medium">Harich Tech</p>
            </div>
          </div>
        </motion.div>
      </div>

      <Marquee
        className="relative z-10 border-y border-gold/15 py-3 text-ivory"
        items={["React.js", "Next.js", "Tailwind", "TypeScript", "JavaScript", "UI Design"]}
      />
    </section>
  );
}
