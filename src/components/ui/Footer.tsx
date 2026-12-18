import { Github, Instagram, Linkedin } from "lucide-react";
import { navLinks, personalInfo, socialLinks } from "@/data/index";

const icons: Record<string, React.ReactNode> = {
  linkedin: <Linkedin size={18} />,
  github: <Github size={18} />,
  instagram: <Instagram size={18} />,
};

export default function Footer() {
  return (
    <footer className="relative z-[50] bg-ink-2 px-5 pb-8 pt-20 text-ivory sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-3xl font-semibold sm:text-4xl">
          Jayrajsinh Jadav
        </p>
        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-ivory/10 pt-8 md:flex-row md:items-center">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ivory/60">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-gold">{l.label}</a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                aria-label={s.platform}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 transition-all hover:border-gold hover:bg-gold hover:text-ink"
              >
                {icons[s.icon]}
              </a>
            ))}
          </div>
        </div>
        <p className="mt-8 text-xs text-ivory/40">
          © {new Date().getFullYear()} {personalInfo.name}. Crafted in Ahmedabad.
        </p>
      </div>
    </footer>
  );
}
