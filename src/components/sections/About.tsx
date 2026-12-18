"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import { education, personalInfo, stats } from "@/data/index";
import { useCountUp } from "@/hooks/useCountUp";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

function Stat({ stat, start }: { stat: (typeof stats)[number]; start: boolean }) {
  const n = useCountUp(stat.value, 1800, start);
  return (
    <div className="border-t border-ink/15 pt-5">
      <p className="font-display text-4xl font-semibold sm:text-5xl">
        {n}
        <span className="text-gold">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-sm text-ink/60">{stat.label}</p>
    </div>
  );
}

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const edu = education[0];

  return (
    <Panel id="about" theme="ivory" z={2}>
      <Reveal>
        <p className="eyebrow">About</p>
      </Reveal>
      <div className="mt-8 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal>
            <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              I build fast, clean and responsive web interfaces.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
              {personalInfo.about.replace(/\s+/g, " ")}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="rounded-2xl bg-ink p-7 text-ivory">
            <GraduationCap className="text-gold" size={28} />
            <h3 className="mt-4 font-display text-2xl font-bold">{edu.institution}</h3>
            <p className="text-sm text-ivory/60">
              {edu.degree} · {edu.startYear}–{edu.endYear}
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ivory/70">
              {edu.achievements.map((a) => (
                <li key={a} className="flex gap-2">
                  <span className="text-gold">–</span> {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-center gap-2 border-t border-ivory/10 pt-5 text-sm text-ivory/60">
              <MapPin size={14} className="text-gold" /> {personalInfo.location}
            </p>
          </div>
        </Reveal>
      </div>

      <div ref={ref} className="mt-10 lg:mt-[5vh] grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s) => (
          <Stat key={s.label} stat={s} start={inView} />
        ))}
      </div>
    </Panel>
  );
}
