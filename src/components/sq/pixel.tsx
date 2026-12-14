import type { ReactNode } from "react";
import type { ModelId } from "@/data/superq";

export type Palette = Record<string, string>;

const C = {
  k: "var(--sq-ink)", w: "var(--sq-cream)", g: "var(--sq-gold)", t: "var(--sq-teal)",
  d: "var(--sq-tealdark)", p: "var(--sq-pink)", l: "var(--sq-lilac)", n: "var(--sq-navy3)",
  v: "var(--sq-navy2)", s: "oklch(0.82 0.07 60)", o: "oklch(0.62 0.09 50)", x: "var(--sq-slate)",
  r: "var(--sq-red)", b: "oklch(0.45 0.07 45)",
};

/** Render rows of single-char cells as crisp SVG rects. "." is transparent. */
export function Sprite({ rows, palette = {}, size, className, title }: {
  rows: string[]; palette?: Palette; size: number; className?: string | undefined; title?: string | undefined;
}) {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const pal: Palette = { ...C, ...palette };
  const rects: ReactNode[] = [];
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x] ?? ".";
      if (ch === ".") continue;
      const fill = pal[ch];
      if (!fill) continue;
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />);
    }
  });
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={size} height={(size * h) / w} className={`pixelated ${className ?? ""}`}
      role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      {rects}
    </svg>
  );
}

export const AVATARS: Record<ModelId, { rows: string[]; palette: Palette; note: string }> = {
  base: {
    note: "Red round head, yellow antenna, blue body",
    palette: { c: "#ff3b3b", e: "#1fa8ff", a: "#ffd21f", d: "#3ccf4e", g: "#ffd21f", p: "#ff8fb8", v: "#222a5c" },
    rows: [
      "........kaak........",
      ".........kk.........",
      "......kkkkkkkk......",
      "....kkcccccccckk....",
      "...kcccccccccccck...",
      "..kcccccccccccccck..",
      "..kcckkcccccckkcck..",
      "..kcckwccccccwkcck..",
      "..kcckkcccccckkcck..",
      "..kpccccccccccccpk..",
      "..kccccckcckccccck..",
      "...kccccckkccccck...",
      "....kkkkkkkkkkkk....",
      "......kddddddk......",
      "....kkkkkkkkkkkk....",
      "...keeeeeeeeeeeek...",
      "..keeeegwkkwgeeeek..",
      "...keeeeeeeeeeeek...",
      "....kkkkkkkkkkkk....",
    ],
  },
  s1: {
    note: "Blue square head, happy eyes, purple body",
    palette: { c: "#1fa8ff", e: "#a040ff", a: "#3ccf4e", d: "#ff8a1f", g: "#ffd21f", p: "#ff8fb8", v: "#222a5c" },
    rows: [
      "....a..........a....",
      "....k..........k....",
      "..kkkkkkkkkkkkkkkk..",
      ".kcccccccccccccccck.",
      "akccccccccccccccccka",
      "akccckcccccccckcccka",
      "akcckckcccccckckccka",
      ".kcccccccccccccccck.",
      ".kpccccccccccccccpk.",
      ".kccccckkkkkkccccck.",
      ".kcccccckppkcccccck.",
      "..kkkkkkkkkkkkkkkk..",
      "...kkkkkkkkkkkkkk...",
      "......kddddddk......",
      "....kkkkkkkkkkkk....",
      "...keeeeeeeeeeeek...",
      "..keeeegwkkwgeeeek..",
      "...keeeeeeeeeeeek...",
      "....kkkkkkkkkkkk....",
    ],
  },
  "2a": {
    note: "Yellow cat-ear head, teal body",
    palette: { c: "#ffd21f", e: "#2ad6c8", a: "#ff3b8a", d: "#ff3b3b", g: "#ffd21f", p: "#ff8fb8", v: "#222a5c" },
    rows: [
      "...k............k...",
      "...kk..........kk...",
      "...kckkkkkkkkkkck...",
      "..kcccccccccccccck..",
      "..kcccccccccccccck..",
      "..kckkkcccccckkkck..",
      "..kckwkcccccckwkck..",
      "..kckkkcccccckkkck..",
      "..kpccccccccccccpk..",
      "..kcccckckkckcccck..",
      "..kccccckcckccccck..",
      "...kcccccccccccck...",
      "....kkkkkkkkkkkk....",
      "......kddddddk......",
      "....kkkkkkkkkkkk....",
      "...keeeeeeeeeeeek...",
      "..keeeegwkkwgeeeek..",
      "...keeeeeeeeeeeek...",
      "....kkkkkkkkkkkk....",
    ],
  },
  b1: {
    note: "Green dome with pink sprout, orange body",
    palette: { c: "#3ccf4e", e: "#ff8a1f", a: "#ff5fa8", d: "#a040ff", g: "#ffd21f", p: "#ff8fb8", v: "#222a5c" },
    rows: [
      ".......aa..aa.......",
      ".........kk.........",
      ".....kkkkkkkkkk.....",
      "...kkcccccccccckk...",
      "..kcccccccccccccck..",
      ".kcccccccccccccccck.",
      ".kcckkcccccccckkcck.",
      ".kcckwccccccccwkcck.",
      ".kcckkcccccccckkcck.",
      ".kcpccccccccccccpck.",
      ".kcccccckkkkcccccck.",
      "..kcccccccccccccck..",
      "...kkkkkkkkkkkkkk...",
      "......kddddddk......",
      "....kkkkkkkkkkkk....",
      "...keeeeeeeeeeeek...",
      "..keeeegwkkwgeeeek..",
      "...keeeeeeeeeeeek...",
      "....kkkkkkkkkkkk....",
    ],
  },
  b2: {
    note: "Purple screen face with star eyes, red body",
    palette: { c: "#a040ff", e: "#ff3b3b", a: "#ffd21f", d: "#3ccf4e", g: "#ffd21f", p: "#ff8fb8", v: "#222a5c" },
    rows: [
      ".....a........a.....",
      ".....k........k.....",
      ".kkkkkkkkkkkkkkkkkk.",
      ".kcccccccccccccccck.",
      ".kckkkkkkkkkkkkkkck.",
      ".kckvgvvvvvvvvgvkck.",
      ".kckgggvvvvvvgggkck.",
      ".kckvgvvvvvvvvgvkck.",
      ".kckvvvgvvvvgvvvkck.",
      ".kckvvvvggggvvvvkck.",
      ".kckkkkkkkkkkkkkkck.",
      ".kpccccccccccccccpk.",
      ".kkkkkkkkkkkkkkkkkk.",
      "......kddddddk......",
      "....kkkkkkkkkkkk....",
      "...keeeeeeeeeeeek...",
      "..keeeegwkkwgeeeek..",
      "...keeeeeeeeeeeek...",
      "....kkkkkkkkkkkk....",
    ],
  },
};

export function Avatar({ id, size = 80, className }: { id: ModelId; size?: number; className?: string }) {
  const a = AVATARS[id];
  return <Sprite rows={a.rows} palette={a.palette} size={size} className={className} />;
}

/** Four-point star sprite */
export function Star({ color = "g", size = 14, className }: { color?: "g" | "w" | "t" | "p"; size?: number; className?: string }) {
  return (
    <Sprite size={size} className={className} rows={[
      "..x..", "..x..", "xxxxx", "..x..", "..x..",
    ]} palette={{ x: C[color] }} />
  );
}

export function Sparkle({ className, color = "w" }: { className?: string; color?: "g" | "w" | "t" | "p" }) {
  return <Sprite size={10} className={className} rows={[".x.", "xxx", ".x."]} palette={{ x: C[color] }} />;
}

/** Rainbow star hues, matching the hero wordmark. */
const STAR_HUES = ["#ff3b3b", "#ff8a1f", "#ffd21f", "#3ccf4e", "#1fa8ff", "#a040ff", "var(--sq-cream)"];
const STAR_ROWS = ["..x..", "..x..", "xxxxx", "..x..", "..x.."];

/** Deterministic pseudo-random spread so SSR and client markup match. */
function starSpots(count: number) {
  let seed = 20261214;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648);
  return Array.from({ length: count }, () => ({
    x: rnd() * 100,
    y: rnd() * 100,
    size: 5 + Math.round(rnd() * 9),
    hue: STAR_HUES[Math.floor(rnd() * STAR_HUES.length)] ?? "var(--sq-cream)",
    delay: rnd() * 2.4,
  }));
}

const STAR_SPOTS = starSpots(39);

/** Twinkling pixel stars across the whole page, behind the report content. */
export function StarField() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      {STAR_SPOTS.map((s, i) => (
        <span key={i} className="sq-twinkle absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%`, animationDelay: `${s.delay}s` }}>
          <Sprite rows={STAR_ROWS} palette={{ x: s.hue }} size={s.size} />
        </span>
      ))}
    </div>
  );
}

/** Desk + mini computer scene with a character */
export function ResearcherScene({ who, flip = false, scale = 1 }: { who: ModelId; flip?: boolean; scale?: number }) {
  return (
    <div className={`relative flex items-end ${flip ? "flex-row-reverse" : ""}`} aria-hidden>
      <div className="relative z-10 -mb-1"><Avatar id={who} size={72 * scale} /></div>
      <Sprite size={84 * scale} rows={[
        "kkkkkkkkkkkkkkkkkk",
        "kvvvvvvvvvvvvvvvvk",
        "kvttttv.ggg.....vk",
        "kv..pppp.ttt....vk",
        "kv.ggg.tttt.....vk",
        "kv....lll..ppp..vk",
        "kv.ttttt.g......vk",
        "kv..gg..pppp....vk",
        "kvvvvvvvvvvvvvvvvk",
        "kkkkkkkkkkkkkkkkkk",
        ".......kkkk.......",
        ".....kkkkkkkk.....",
        "kkkkkkkkkkkkkkkkkk",
        "kddddddddddddddddk",
        "kkkkkkkkkkkkkkkkkk",
        ".kk............kk.",
        ".kk............kk.",
      ]} />
      <Sparkle className="sq-twinkle absolute -top-3 left-1/2" color="g" />
    </div>
  );
}

/** Tiny pixel wordmark: gold SUPER + pink Q */
const GLYPHS: Record<string, string[]> = {
  S: ["xxxx", "x...", "xxxx", "...x", "xxxx"],
  U: ["x..x", "x..x", "x..x", "x..x", "xxxx"],
  P: ["xxxx", "x..x", "xxxx", "x...", "x..."],
  E: ["xxxx", "x...", "xxx.", "x...", "xxxx"],
  R: ["xxx.", "x..x", "xxx.", "x.x.", "x..x"],
  Q: ["xxxx.", "x..x.", "x..x.", "x.xx.", "xxxxx"],
};
export function Wordmark({ size = 104 }: { size?: number }) {
  const word = "SUPERQ";
  let x = 0;
  const rects: ReactNode[] = [];
  for (const ch of word) {
    const g = GLYPHS[ch] ?? [];
    const fill = ch === "Q" ? C.p : C.g;
    g.forEach((row, y) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== "x") continue;
        rects.push(<rect key={`s${ch}${x}-${i}-${y}`} x={x + i + 0.6} y={y + 0.6} width={1} height={1} fill={C.k} />);
        rects.push(<rect key={`${ch}${x}-${i}-${y}`} x={x + i} y={y} width={1} height={1} fill={fill} />);
      }
    });
    x += (g[0]?.length ?? 4) + 1;
  }
  return (
    <svg viewBox={`0 0 ${x} 6`} width={size} height={(size * 6) / x} className="pixelated" role="img" aria-label="SuperQ">
      {rects}
    </svg>
  );
}

/** Branching teal circuit traces with colored pads, for outer edges */
export function Circuit({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox="0 0 120 900" className={`pointer-events-none absolute top-24 hidden h-[900px] w-[120px] xl:block ${side === "left" ? "left-0" : "right-0 -scale-x-100"}`} aria-hidden>
      <g fill="none" stroke="var(--sq-tealdark)" strokeWidth="2" opacity="0.7">
        <path d="M0 60 H40 V140 H80 V220" />
        <path d="M40 140 V300 H20 V420" />
        <path d="M0 500 H60 V580 H100 V640" />
        <path d="M60 580 V760 H30 V860" />
      </g>
      {[[80, 220, "var(--sq-gold)"], [20, 420, "var(--sq-pink)"], [100, 640, "var(--sq-teal)"], [30, 860, "var(--sq-lilac)"]].map(([x, y, c]) => (
        <rect key={`${x}-${y}`} x={Number(x) - 5} y={Number(y) - 5} width="10" height="10" fill={String(c)} stroke="var(--sq-ink)" strokeWidth="2" />
      ))}
    </svg>
  );
}

export function Constellation({ className }: { className?: string }) {
  const pts: [number, number][] = [[10, 30], [50, 12], [92, 40], [140, 20]];
  return (
    <svg viewBox="0 0 150 50" className={`pointer-events-none ${className ?? ""}`} aria-hidden>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--sq-cream)" strokeOpacity="0.25" strokeDasharray="2 4" />
      {pts.map(([x, y], i) => (
        <g key={i} className="sq-twinkle" style={{ animationDelay: `${i * 0.5}s` }}>
          <rect x={x - 1} y={y - 4} width="2" height="8" fill={i % 2 ? "var(--sq-gold)" : "var(--sq-cream)"} />
          <rect x={x - 4} y={y - 1} width="8" height="2" fill={i % 2 ? "var(--sq-gold)" : "var(--sq-cream)"} />
        </g>
      ))}
    </svg>
  );
}

/** Hero teammate artwork. These are researchers, not model icons. */
const HERO_PALETTE: Palette = {"k":"oklch(0.2024 0.0385 273.5)","h":"oklch(0.2538 0.0283 281.2)","i":"oklch(0.3691 0.0226 299.3)","d":"oklch(0.7550 0.1004 37.8)","s":"oklch(0.8877 0.0715 57.8)","b":"oklch(0.4585 0.0439 281.2)","j":"oklch(0.8548 0.0282 232.7)","w":"oklch(0.9678 0.0421 90.8)","r":"oklch(0.7755 0.1275 23.9)","o":"oklch(0.6605 0.1167 36.7)","g":"oklch(0.6319 0.0299 281.0)","c":"oklch(0.4934 0.0339 276.6)","t":"oklch(0.8678 0.0786 49.4)","p":"oklch(0.8640 0.0661 9.1)","v":"oklch(0.5984 0.1108 227.4)","a":"oklch(0.7062 0.1078 60.9)","z":"oklch(0.9093 0.0685 70.3)","q":"oklch(0.3758 0.0595 252.1)","G":"oklch(0.4120 0.0692 175.4)","M":"oklch(0.5600 0.0997 158.3)","H":"oklch(0.7625 0.1226 143.3)","n":"oklch(0.3782 0.0735 266.8)","N":"oklch(0.2821 0.0476 269.7)","l":"oklch(0.5168 0.0892 275.9)"};

const RIGHT_RESEARCHER = `............kkkkkkkk............
.........kkkhhhhhhhhk...........
.......kkhhhhhhhhhhhhkk.........
......khhhhhhiiiiihhhhhkk.......
.....khhhiihhhhhhhhhihhhhk......
....khhihhhhhhhhhhhhhihhhhk.....
....khhhhhhhhhhihhhhhhhhhhk.....
...khhiihhhihhhhihhhhhhiihhk....
...khihhhhhihhhhihhhhihhihhk....
...khhhhhhihhhhihhhhihhhihhk....
...khhhhhihhhihhhhhihhhhihhk....
...khhhhhhdhhhhhhhdhhhhhhhhk....
...khhhdddssddddssdddhhihhhk....
...khhsssssssssssssssshhihhk....
...khjbbbbbbssbbbbbbbjhhhhhk....
...khbwwkkksbbsskkkssbjjjjhk....
...khbwskwksbssbkwkssbhhsshk....
...khbsskkksbssbkkkssbhhodhk....
...khhjbbbbbssssbbbbjhhhshhk....
...khhssrrsssdssrrssshhhkhhk....
...khhdssssosssossssdhhhkhhk....
..qvhhksssssooossssskhhhkhhk....
...qvhdkdsssssssssdkhhhhkhhk....
...kqvhkkkddssssddkkhhhhhihk....
..kkkkkkkkkkddddkkchhhhhhiihk...
.kwwwwwwkcctdddttcghhhhhiihhk...
kwwjjjjwwkgtttttcggghhhhihhhkk..
kqqqqqqqqkggcccggggghhhkihhkkgk.
.kaawzaakppggppgpggghhhhhhkgwgk.
.kzazzazkkgppggppgpghhkhhkgjwgk.
.kwzzaaskskggggggggghhkgkgjwgck.
.kzzzaaskskppppggggggkgcgjwgcck.
..kkkkkkkkkkkkkkkkkkkkkkkkkkkkk.`.split("\n");

const LEFT_RESEARCHER = `............kkkkkkkk............
.........kkkhhhhhhhhkkk.........
.......kkhhhhiiihhhhhhhkk.......
......khhhhiiihhhhhhhhhhhk......
.....khhhiiihhhhhhhhhhhhhhk.....
....khhiiihhhhhhhhhhhhhhhhhk....
...khhiiihhhhhhhhihhhhhhhhhhk...
...khhiihhhhhhhiihhhhhhhhhhhk...
...khhihhhhhhhiihhhhhhhhhhhhk...
...khhhhhhhhiihhhhhhhhhhhhhhk...
...khhhhhhhihhhhhhhhhhhhhhhhk...
...khhhhhhhdssddhhhhhhhhhhhhk...
...khhhhdddssssssddhhhhhhhhhk...
...khhhsssssssssssssssshhhhhk...
...khjbbbbbbssbbbbbbbjhhhhhhk...
...khbwwkkksbbsskkkssbhhhhhhk...
...khbwskwksbssbkwkssbhhhhhhk...
...khbsskkksbssbkkkssbhhhhhhk...
...khhjbbbbbssssbbbbjhhhhhhhk...
...khhssrrsssdssrrssshhhhhhhk...
...khhdssssosssossssdhhhhhhhk...
...khhksssssooossssskhhhhhhhk...
...khhdkdsssssssssdkhhhhhhhhk...
...khhhkkkddssssddkkhhhhhhhhk...
...khhhhhkkkddddkkkhhhhhhhhhk...
..khhhhhknnnsssssnnnkhhhhhhhhk..
..khhhhknNnwsssswnNnnkhhhhhhk...
.khhhhknNNnnwwwwnnNNnnkhhhhhhk..
.khhhknNNNnnwwwwnnNNNnnkhhhhhk..
.khhknNNNNnnwwwwnnNNNNnnkhhhhk..
.khhknNNNNnnwwwwnnNNNNnnkhhhhk..
.khhknNNNNnnwwwwnnNNNNnnkhhhhk..
..kkkkkkkkkkkkkkkkkkkkkkkkkkkk..`.split("\n");

export function ResearcherPortrait({ side, size = 88 }: { side: "left" | "right"; size?: number }) {
  if (side === "left") {
    return <Sprite rows={LEFT_RESEARCHER.map((r) => [...r].reverse().join(""))} palette={{ ...HERO_PALETTE,
      h: "oklch(0.43 0.14 305)", i: "var(--sq-lilac)", b: "var(--sq-ink)",
      j: "var(--sq-navy3)",
    }} size={size} />;
  }
  return <Sprite rows={RIGHT_RESEARCHER} palette={HERO_PALETTE} size={size} />;
}

const TEDDY_PET = `........................
........................
....kk.kk...............
...kbbkbbk..............
..kbooooobk.............
.kboaoaooobk............
.kbokookoobk..kkkkkk....
.kbbotttoobkkboooaobk...
..kbttkttbkboaooooobk...
...kbtttbkboooooooobk...
...kkbbbkbboooooooobkk..
..ktttkktttkoooooobtttk.
..kkkkkkkkkkkkkkkkkkkk..
........................`.split("\n");

const CAT_PET = `..k.........k...
.kgk.......kgk..
.kgpkkkkkkkpgk..
.kgggggggggggk..
.kggkkgggkkggk..
.kggkwgggkwggk..
.kgggggpggggk...
..kgglllllggk...
...kkgggggkk....
...kgggggggk....
..kgglllllggk...
..kgglllllggk.kk
..kgglllllggkkgk
..kggggggggggk..
..kklkkkkklkk...
..kkkkkkkkkkk...`.split("\n");

/** Tiny resting pets, drawn on the same pixel grid as the researchers. */
export function PetSprite({ kind, size = 40 }: { kind: "teddy" | "cat"; size?: number }) {
  return <Sprite rows={kind === "teddy" ? TEDDY_PET : CAT_PET} size={kind === "cat" ? size * 0.72 : size}
    palette={kind === "teddy" ? {
      b: "oklch(0.42 0.08 50)", o: "oklch(0.64 0.11 58)",
      a: "oklch(0.76 0.11 70)", t: "oklch(0.82 0.08 72)",
    } : { g: "var(--sq-slate)", l: "var(--sq-cream)", p: "var(--sq-pink)" }} />;
}

const AUTHORS = {
  left: { name: "Jade", handle: "@yiyu-tian", href: "https://github.com/yiyu-tian" },
  right: { name: "Shuting", handle: "@stzoozz", href: "https://github.com/stzoozz" },
} as const;

function AuthorLabel({ side, size }: { side: "left" | "right"; size: number }) {
  return (
    <div className="text-center font-vt leading-tight text-navy" style={{ fontSize: size }}>
      <span className="block">{AUTHORS[side].name}</span>
      <a href={AUTHORS[side].href} target="_blank" rel="noopener noreferrer"
        className="block underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy">
        {AUTHORS[side].handle}
      </a>
    </div>
  );
}

/** A researcher with her pet. Left sits left of the pet, right mirrors. */
export function HeroDesk({ side, scale = 1 }: { side: "left" | "right"; scale?: number }) {
  return (
    <div className="relative flex flex-col items-center gap-1">
      <div className={`flex items-end gap-2 ${side === "right" ? "flex-row-reverse" : ""}`}>
        <div className="relative z-10 -mb-1"><ResearcherPortrait side={side} size={90 * scale} /></div>
        <PetSprite kind={side === "left" ? "teddy" : "cat"} size={62 * scale} />
      </div>
      <AuthorLabel side={side} size={20} />
      <Sparkle className="sq-twinkle absolute -top-3 left-1/2" color="g" />
    </div>
  );
}

/** Mobile and tablet: both researchers with their pets. */
export function HeroDuo({ scale = 1 }: { scale?: number }) {
  return (
    <div className="relative flex items-end justify-center gap-2">
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-end gap-2">
          <div className="relative z-10 -mb-1"><ResearcherPortrait side="left" size={72 * scale} /></div>
          <PetSprite kind="teddy" size={50 * scale} />
        </div>
        <AuthorLabel side="left" size={18} />
      </div>
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-end gap-2">
          <PetSprite kind="cat" size={50 * scale} />
          <div className="relative z-10 -mb-1"><ResearcherPortrait side="right" size={72 * scale} /></div>
        </div>
        <AuthorLabel side="right" size={18} />
      </div>
      <Sparkle className="sq-twinkle absolute -top-3 left-1/2" color="g" />
    </div>
  );
}
