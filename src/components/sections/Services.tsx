"use client";
import { services } from "@/data/index";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

export default function Services() {
  return (
    <Panel id="services" theme="ivory" z={7}>
      <Reveal>
        <p className="eyebrow">Services</p>
        <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
          What I can <span className="text-gold">do for you</span>
        </h2>
      </Reveal>

      <div className="mt-10 lg:mt-[5vh] border-t border-ink/15">
        {services.map((s) => (
          <Reveal key={s.id}>
            <div className="group grid items-start gap-4 border-b border-ink/15 py-5 lg:py-[2.2vh] transition-all duration-500 hover:bg-ink hover:px-6 hover:text-ivory sm:grid-cols-[80px_1.2fr_1.5fr_auto] sm:gap-8">
              <span className="font-display text-lg font-semibold text-gold">{s.number}</span>
              <h3 className="font-display text-xl font-semibold sm:text-2xl">{s.title}</h3>
              <p className="text-sm leading-relaxed opacity-70 sm:text-base">{s.description}</p>
              <div className="flex flex-wrap gap-2 sm:max-w-[200px] sm:justify-end">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-full border-soft px-3 py-1 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}
