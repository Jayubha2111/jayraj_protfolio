"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, personalInfo } from "@/data/index";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // active section = last one whose top has passed 40% of viewport
      let current = "hero";
      for (const l of navLinks) {
        const el = document.querySelector(l.href);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = l.href.slice(1);
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[100] flex justify-center px-4 pt-4"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-500 ${
            scrolled
              ? "border-gold/20 bg-ink/80 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#hero" className="font-display text-lg font-semibold tracking-tight text-ivory">
            JJ<span className="text-gold">.</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const on = active === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                      on ? "bg-gold text-ink" : "text-ivory/70 hover:text-gold"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a href={personalInfo.resumeLink} target="_blank" rel="noreferrer" className="btn-gold hidden !py-2.5 !text-[13px] lg:inline-flex">
            Resume
          </a>
          <button onClick={() => setOpen(true)} className="text-ivory lg:hidden" aria-label="Open menu">
            <Menu size={24} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 90% 5%)" }}
            animate={{ clipPath: "circle(150% at 90% 5%)" }}
            exit={{ clipPath: "circle(0% at 90% 5%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[200] flex flex-col bg-ink px-8 py-8"
          >
            <button onClick={() => setOpen(false)} className="self-end text-ivory" aria-label="Close menu">
              <X size={28} />
            </button>
            <ul className="mt-10 flex flex-1 flex-col justify-center gap-5">
              {navLinks.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl font-bold text-ivory transition-colors hover:text-gold"
                  >
                    <span className="mr-3 text-sm text-gold">0{i + 1}</span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
