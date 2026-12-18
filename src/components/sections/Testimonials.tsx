"use client";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/index";
import Panel from "@/components/ui/Panel";
import Reveal from "@/components/ui/Reveal";

export default function Testimonials() {
  return (
    <Panel id="testimonials" theme="dark2" z={8} className="!min-h-0">
      <Reveal>
        <p className="eyebrow">Kind words</p>
        <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
          What people <span className="text-gold">say</span>
        </h2>
      </Reveal>
      <div className="mt-10 lg:mt-[5vh] grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.12}>
            <figure className="h-full rounded-2xl border border-gold/20 bg-ink-3 p-8 sm:p-10">
              <Quote className="text-gold" size={36} />
              <blockquote className="mt-5 text-lg leading-relaxed text-ivory/85">{t.text}</blockquote>
              <figcaption className="mt-8 border-t border-ivory/10 pt-5">
                <p className="font-display text-lg font-bold">{t.name}</p>
                <p className="text-sm text-ivory/50">
                  {t.role} · {t.company}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Panel>
  );
}
