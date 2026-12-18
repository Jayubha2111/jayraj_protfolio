"use client";
import { useEffect, useRef } from "react";

interface PanelProps {
  id: string;
  children: React.ReactNode;
  theme?: "dark" | "dark2" | "ivory";
  className?: string;
  z: number;
}

const themes = {
  dark: "bg-ink text-ivory",
  dark2: "bg-ink-2 text-ivory",
  ivory: "bg-ivory text-ink",
};

/**
 * A full-width panel that pins itself while you read it and is then covered
 * by the next panel sliding over it (stacked-sections effect).
 * Tall panels scroll fully first: `top` = min(0, viewportHeight - panelHeight).
 */
export default function Panel({ id, children, theme = "dark", className = "", z }: PanelProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (window.innerWidth < 1024) {
        el.style.top = "";
        return;
      }
      el.style.top = `${Math.min(0, window.innerHeight - el.offsetHeight)}px`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      style={{ zIndex: z }}
      className={`relative lg:sticky rounded-t-2xl lg:rounded-t-3xl ${
        z > 1 ? "-mt-6 lg:-mt-8 shadow-[0_-30px_80px_rgba(0,0,0,0.55)]" : ""
      } ${themes[theme]} ${className}`}
    >
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-5 py-20 sm:px-8 lg:px-12 lg:py-[max(4rem,9vh)]">
        {children}
      </div>
    </section>
  );
}
