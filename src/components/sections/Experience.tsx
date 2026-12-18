"use client";
import { experiences } from "@/data/index";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <Panel id="experience" theme="dark" z={3}>
      <Reveal>
        <p className="eyebrow">Experience</p>
        <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
          Where I&apos;ve been <span className="text-gold">building</span>
        </h2>
      </Reveal>

      <div className="mt-10 lg:mt-[5vh] space-y-6">
        {experiences.map((e) => (
          <Reveal key={e.id}>
            <article className="grid gap-8 rounded-2xl border border-gold/20 bg-ink-2 p-6 sm:p-8 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <p className="text-sm text-gold">
                  {e.startDate} — {e.endDate}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{e.company}</h3>
                <p className="mt-1 text-ivory/60">
                  {e.role} · {e.type}
                </p>
                <p className="mt-1 text-sm text-ivory/40">
                  {e.location} · {e.mode}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {e.techStack.map((t) => (
                    <span key={t} className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-ivory/70">{e.description}</p>
                <ul className="mt-6 divide-y divide-ivory/10">
                  {e.responsibilities.map((r, i) => (
                    <li key={r} className="flex gap-4 py-3 text-sm text-ivory/80">
                      <span className="font-display text-gold">0{i + 1}</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}
