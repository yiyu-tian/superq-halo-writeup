import { useEffect, useState } from "react";
import { Wordmark, HeroDesk, HeroDuo, Star, Sparkle, Constellation } from "./pixel";

const LINKS = [
  { href: "#results", label: "Results" },
  { href: "#compare", label: "Models" },
  { href: "#training", label: "Training" },
  { href: "#findings", label: "Findings" },
  { href: "#reproduce", label: "Reproduce" },
];

export function Nav() {
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const segs = 12;
  const lit = Math.round(progress * segs);
  return (
    <nav className="sticky top-0 z-50 border-b-4 border-ink bg-ink" aria-label="Main">
      <div className="mx-auto flex h-14 max-w-[1080px] items-center gap-4 px-4">
        <a href="#top" className="shrink-0" aria-label="SuperQ home"><Wordmark size={92} /></a>
        <div className="flex min-w-0 flex-1 items-center gap-2" aria-label={`Reading progress ${Math.round(progress * 100)}%`} role="img">
          <span className="hidden font-pixel text-[9px] text-gold sm:inline">XP</span>
          <div className="flex w-full max-w-[220px] gap-[2px] border-2 border-tealdark p-[2px]">
            {Array.from({ length: segs }, (_, i) => (
              <span key={i} className={`h-2 flex-1 ${i < lit ? (i % 3 === 2 ? "bg-pink" : "bg-gold") : "bg-navy2"}`} />
            ))}
          </div>
        </div>
        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}><a href={l.href} className="px-2 py-1 font-vt text-[22px] text-cream hover:bg-navy3 hover:text-gold">{l.label}</a></li>
          ))}
        </ul>
        <button type="button" className="px-frame-sm bg-navy3 px-2 py-1 font-pixel text-[10px] text-cream md:hidden"
          aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>
      {open && (
        <ul id="mobile-menu" className="border-t-4 border-tealdark bg-ink px-4 pb-3 md:hidden">
          {LINKS.map((l) => (
            <li key={l.href}><a href={l.href} onClick={() => setOpen(false)} className="block py-2 font-vt text-[24px] text-cream">▸ {l.label}</a></li>
          ))}
        </ul>
      )}
    </nav>
  );
}

const RAINBOW = ["#ff3b3b", "#ff8a1f", "#ffd21f", "#3ccf4e", "#1fa8ff", "#4a5bff", "#a040ff"];

export function Hero() {
  return (
    <section id="top" className="relative mx-auto mt-8 max-w-[1080px] scroll-mt-20 px-4 sm:mt-[50px]">
      <Constellation className="absolute -top-10 left-6 w-[150px]" />
      <Constellation className="absolute -top-8 right-8 w-[120px] -scale-x-100" />
      <div className="px-frame relative bg-teal px-3 py-5 sm:min-h-[275px] sm:px-8 sm:py-8">
        <Star className="sq-twinkle absolute left-5 top-4" color="w" />
        <Star className="sq-twinkle absolute bottom-5 right-6" color="g" size={18} />
        <Sparkle className="sq-twinkle absolute right-1/3 top-5" color="p" />
        <div className="grid min-w-0 items-center gap-6 lg:grid-cols-[auto_minmax(0,1fr)_auto]">
          <div className="hidden lg:block"><HeroDesk side="left" /></div>
          <div className="min-w-0 text-center">
            <span className="inline-block bg-navy px-3 py-1 font-pixel text-[9px] text-cream px-frame-sm">HALO 2026 / ft-gpt-oss</span>
            <h1 className="mt-4 whitespace-nowrap font-pixel text-[clamp(30px,10vw,72px)] leading-[1.15] text-gold sm:mt-5"
              style={{ textShadow: "3px 3px 0 var(--sq-navy), 6px 6px 0 var(--sq-navy), 7px 7px 0 var(--sq-ink)" }}>
              {"SuperQ".split("").map((ch, i) => <span key={i} style={{ color: RAINBOW[i] }}>{ch}</span>)}
            </h1>
            <div className="mx-auto mt-4 flex h-[4px] max-w-[340px] gap-[3px] sm:mt-6" aria-hidden>
              {RAINBOW.map((c, i) => <span key={i} className="flex-1" style={{ background: c }} />)}
            </div>
            <p className="mt-3 font-vt text-[23px] leading-tight text-ink sm:mt-4 sm:text-[25px]">Teaching gpt-oss-20b to write secure code</p>
            <a href="https://github.com/yiyu-tian/halo/tree/superq-submission" target="_blank" rel="noopener noreferrer"
              className="mt-2 inline-block font-vt text-[20px] text-navy underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">View on GitHub ↗</a>
          </div>
          <div className="hidden lg:block"><HeroDesk side="right" /></div>
        </div>
        <div className="mt-4 flex justify-center sm:hidden">
          <HeroDuo scale={0.82} />
        </div>
        <div className="mt-6 hidden justify-center sm:flex lg:hidden">
          <HeroDuo />
        </div>
      </div>
    </section>
  );
}
