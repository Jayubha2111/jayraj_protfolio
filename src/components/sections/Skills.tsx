"use client";
import { motion } from "framer-motion";
import { skills } from "@/data/index";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

const groups = [
  { title: "Languages", items: skills.languages },
  { title: "Frameworks", items: skills.frameworks },
  { title: "Tools", items: skills.tools },
];

export default function Skills() {
  return (
    <Panel id="skills" theme="dark" z={6}>
      <Reveal>
        <p className="eyebrow">Skills</p>
        <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
          The <span className="text-gold">toolkit</span>
        </h2>
      </Reveal>

      <div className="mt-10 lg:mt-[5vh] grid gap-6 lg:grid-cols-3">
        {groups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.1}>
            <div className="h-full rounded-2xl border border-gold/15 bg-ink-2 p-6">
              <h3 className="font-display text-xl font-bold text-gold">{g.title}</h3>
              <div className="mt-6 space-y-3 lg:space-y-[1.8vh]">
                {g.items.map((s) => (
                  <div key={s.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span>{s.name}</span>
                      <span className="text-ivory/50">{s.level}%</span>
                    </div>
                    <div className="h-[3px] rounded-full bg-ivory/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-gold-dark to-gold-light"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <div className="flex flex-wrap gap-3">
          {skills.concepts.map((c) => (
            <span
              key={c}
              className="rounded-full border border-ivory/15 px-5 py-2.5 text-sm text-ivory/70 transition-colors hover:border-gold hover:text-gold"
            >
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </Panel>
  );
}
