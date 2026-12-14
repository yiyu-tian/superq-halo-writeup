import type { ReactNode, ButtonHTMLAttributes } from "react";

export function SectionHead({ id, num, tab, title, lede, tone = "teal" }: {
  id: string; num: string; tab: string; title: string; lede?: ReactNode; tone?: "teal" | "gold" | "pink" | "lilac";
}) {
  const bg = { teal: "bg-teal", gold: "bg-gold", pink: "bg-pink", lilac: "bg-lilac" }[tone];
  return (
    <header id={id} className="mb-8 scroll-mt-20">
      <div className={`inline-flex items-center gap-3 ${bg} px-frame-sm px-3 py-1 text-ink`}>
        <span className="font-pixel text-[10px]">{num}</span>
        <span className="font-vt text-[22px] leading-none">{tab}</span>
      </div>
      <h2 className="mt-5 font-pixel text-[18px] leading-[1.5] text-cream sm:text-[24px]">{title}</h2>
      {lede && <div className="mt-3 max-w-[760px] text-[16px] text-muted-foreground">{lede}</div>}
    </header>
  );
}

export function PxButton({ active, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button type="button" {...rest}
      className={`px-frame-sm px-press font-vt text-[22px] leading-none px-3 py-2 ${active ? "bg-gold text-ink" : "bg-navy3 text-cream hover:bg-navy2"} ${className ?? ""}`}>
      {children}
    </button>
  );
}

export function Panel({ children, className, tone = "navy2" }: { children: ReactNode; className?: string; tone?: "navy2" | "navy3" | "cream" }) {
  const bg = { navy2: "bg-navy2 text-cream", navy3: "bg-navy3 text-cream", cream: "bg-cream text-ink" }[tone];
  return <div className={`px-frame ${bg} ${className ?? ""}`}>{children}</div>;
}

export function Terminal({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`px-frame bg-ink ${className ?? ""}`}>
      <div className="flex items-center gap-2 border-b-4 border-ink bg-tealdark px-3 py-1">
        <span className="h-3 w-3 bg-pink" /><span className="h-3 w-3 bg-gold" /><span className="h-3 w-3 bg-teal" />
        <span className="ml-2 font-vt text-[20px] text-cream">{title}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/** Segmented bar: value 0-100 rendered as N chunky cells with stepped fill */
export function SegBar({ value, color = "bg-teal", segments = 20, label }: { value: number; color?: string; segments?: number; label: string }) {
  const filled = Math.round((value / 100) * segments);
  return (
    <div role="img" aria-label={`${label}: ${value.toFixed(1)}%`} className="flex gap-[3px] border-[3px] border-ink bg-ink p-[3px]">
      {Array.from({ length: segments }, (_, i) => (
        <span key={i} className={`h-4 flex-1 step-bar ${i < filled ? color : "bg-navy"}`} style={{ transitionDelay: `${i * 18}ms` }} />
      ))}
    </div>
  );
}

export function Takeaway({ children }: { children: ReactNode }) {
  return (
    <p className="mt-5 border-l-[6px] border-gold bg-navy3/60 px-4 py-3 text-[16px] text-cream">
      <span className="mr-2 font-pixel text-[10px] text-gold">TAKEAWAY</span>{children}
    </p>
  );
}
