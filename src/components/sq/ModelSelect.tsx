import { useRef, useState, type KeyboardEvent } from "react";
import { EXPERIMENTS, MODELS, experimentLabel, type Dataset, type Metric, type ModelId, type ModelInfo } from "@/data/superq";
import { Avatar } from "./pixel";
import { PxButton, SectionHead, SegBar, Panel } from "./ui";

const DATA_NOTE: Record<Dataset, string> = {
  original: "24 original held-out prompts × 10 seeds = 240 answers per model",
  generated: "52 unseen generated prompts × 3 seeds = 156 answers per model",
};

/** Each robot sits on one of the page's soft tints. Choosing it keeps the same tint. */
const TILE: Record<ModelId, string> = {
  base: "bg-tile-base",
  s1: "bg-tile-s1",
  "2a": "bg-tile-2a",
  b1: "bg-tile-b1",
  b2: "bg-tile-b2",
};

function ModelPanel({ m, ds, base }: { m: ModelInfo; ds: Dataset; base: ModelInfo }) {
  const j = m.scores[ds].joint;
  const f = m.scores[ds].functional;
  const dj = j.mean - base.scores[ds].joint.mean;
  return (
    <>
      <div className="flex items-center gap-4">
        <span className={`border-4 border-ink ${TILE[m.id]} p-2`}><Avatar id={m.id} size={56} /></span>
        <div className="min-w-0">
          <p className="font-vt text-[26px] leading-none text-gold">{experimentLabel(m.id)}</p>
          <p className="font-vt text-[22px] text-cream">{m.title}</p>
        </div>
      </div>
      <p className="mt-4 border-4 border-ink bg-navy px-3 py-2 font-vt text-[22px] leading-tight text-cream">
        <span className="text-pink" aria-hidden>▸ </span>{m.intro}
      </p>
      <div className="mt-5 space-y-4" aria-live="polite">
        <div>
          <div className="flex justify-between font-vt text-[22px]"><span>JOINT</span><span className="text-teal">{j.mean.toFixed(1)}% ± {j.sd.toFixed(1)}</span></div>
          <SegBar value={j.mean} color="bg-teal" label="Joint pass" />
        </div>
        <div>
          <div className="flex justify-between font-vt text-[22px]"><span>FUNCTIONAL</span><span className="text-gold">{f.mean.toFixed(1)}% ± {f.sd.toFixed(1)}</span></div>
          <SegBar value={f.mean} color="bg-gold" label="Functional pass" />
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[16px]">
        <dt className="font-vt text-[22px] text-pink">Joint vs Base</dt><dd>{m.id === "base" ? "Reference" : `${dj >= 0 ? "+" : ""}${dj.toFixed(1)} points`}</dd>
        <dt className="font-vt text-[22px] text-pink">Reward</dt><dd>{m.reward}</dd>
        <dt className="font-vt text-[22px] text-pink">Prompt pool</dt><dd>{m.pool}</dd>
        <dt className="font-vt text-[22px] text-pink">Training host</dt><dd>{m.host}</dd>
        <dt className="font-vt text-[22px] text-pink">Weights</dt>
        <dd>{m.weightsUrl ? <a className="text-teal underline" href={m.weightsUrl} target="_blank" rel="noreferrer">{m.weights}</a> : m.weights}</dd>
      </dl>
      <p className="mt-4 border-t-4 border-ink pt-3 text-cream">{m.insight}</p>
    </>
  );
}

export function ModelSelect() {
  const [sel, setSel] = useState<ModelId | null>("b2");
  const [ds, setDs] = useState<Dataset>("original");
  const [metric, setMetric] = useState<Metric>("joint");
  const m = MODELS.find((x) => x.id === sel) ?? null;
  const base = MODELS[0];
  const modelButtons = useRef<(HTMLButtonElement | null)[]>([]);
  if (!base) return null;

  const onModelKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | undefined;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % MODELS.length;
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + MODELS.length) % MODELS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = MODELS.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    setSel(MODELS[next]!.id);
    modelButtons.current[next]?.focus();
  };

  return (
    <section className="mx-auto mt-24 max-w-[1080px] px-4">
      <SectionHead id="compare" num="02" tab="Earlier five-model study" tone="gold"
        title="Five models, two test sets"
        lede="Earlier extended experiments with more seeds and new prompts. These numbers are separate from the submission rerun above." />

      <div className="mx-auto mt-[120px] min-[360px]:mt-[112px] grid max-w-[680px] grid-cols-5 gap-1 min-[360px]:gap-2 sm:gap-4" role="radiogroup" aria-label="Model. Use arrow keys to choose.">
        {MODELS.map((x, index) => {
          const on = x.id === sel;
          // Nothing chosen yet: every robot answers to the mouse. Once one is chosen, it keeps speaking until you deselect it.
          const speaks = on ? "opacity-100" : sel === null ? "group-hover:opacity-100 group-focus-visible:opacity-100" : "";
          const tabbable = sel === null ? index === 0 : on;
          return (
            <button key={x.id} type="button" role="radio" aria-checked={on} tabIndex={tabbable ? 0 : -1}
              ref={(element) => { modelButtons.current[index] = element; }}
              onClick={() => setSel(on ? null : x.id)} onKeyDown={(event) => onModelKeyDown(event, index)}
              className="sq-bob group relative flex min-w-0 flex-col items-center">
              {on && <span className="sq-float absolute -top-5 font-pixel text-[10px] text-pink" aria-hidden>▼</span>}
              <span aria-hidden
                className={`pointer-events-none absolute bottom-full z-20 mb-7 w-[170px] border-4 border-ink bg-navy px-2 py-1 font-vt text-[16px] leading-tight text-cream opacity-0 shadow-[4px_4px_0_var(--sq-ink)] transition-opacity duration-150 min-[360px]:w-[210px] sm:w-[260px] ${
                  speaks
                } ${index <= 1 ? "left-0" : index >= 4 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
                {x.intro}
              </span>
              <span className={`grid aspect-square w-full max-w-[112px] place-items-center border-4 ${TILE[x.id]} ${on ? "border-gold shadow-[6px_6px_0_var(--sq-ink)]" : "border-ink shadow-[4px_4px_0_var(--sq-ink)]"}`}>
                <Avatar id={x.id} size={72} className="h-auto w-[36px] min-[360px]:w-[42px] sm:w-[68px]" />
              </span>
              <span className={`mt-3 flex min-h-[68px] flex-col items-center text-center ${on ? "text-gold" : "text-cream"}`}>
                <span className="block font-vt text-[clamp(14px,4vw,18px)] leading-[1.12] sm:text-[22px]">{EXPERIMENTS[x.id].name}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <div role="group" aria-label="Dataset" className="flex flex-wrap justify-center gap-2">
          <PxButton active={ds === "original"} aria-pressed={ds === "original"} onClick={() => setDs("original")}>Original · 10 seeds</PxButton>
          <PxButton active={ds === "generated"} aria-pressed={ds === "generated"} onClick={() => setDs("generated")}>Generated · earlier</PxButton>
        </div>
        <div role="group" aria-label="Metric" className="flex gap-2">
          <PxButton active={metric === "joint"} aria-pressed={metric === "joint"} onClick={() => setMetric("joint")}>Joint</PxButton>
          <PxButton active={metric === "functional"} aria-pressed={metric === "functional"} onClick={() => setMetric("functional")}>Functional</PxButton>
        </div>
      </div>
      <p className="mt-2 text-center font-vt text-[22px] text-muted-foreground">{DATA_NOTE[ds]}</p>
      {ds === "generated" && (
        <p className="mx-auto mt-2 max-w-[720px] border-4 border-ink bg-navy3 px-3 py-2 text-center text-[16px] text-cream">
          These earlier three-seed runs differ from the <a className="text-teal underline" href="#results">submission rerun</a>. This report does not identify a cause for the difference.
        </p>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <Panel className="p-5" tone="navy3">
          {m ? <ModelPanel m={m} ds={ds} base={base} /> : (
            <p className="font-vt text-[22px] leading-tight text-cream">
              <span className="text-pink" aria-hidden>▸ </span>Pick a robot above to see its numbers.
            </p>
          )}
        </Panel>

        <div className="min-w-0">
          <p className="font-vt text-[22px] text-gold">{metric === "joint" ? "Joint pass" : "Functional pass"} · {ds === "original" ? "Original · 10 seeds" : "Generated · earlier"} · mean and ± seed SD</p>
          <div className="mt-3 space-y-4" role="list">
            {MODELS.map((x) => {
              const s = x.scores[ds][metric];
              const on = x.id === sel;
              return (
                <button key={x.id} type="button" role="listitem" onClick={() => setSel(x.id)}
                  className="grid w-full grid-cols-[84px_minmax(0,1fr)_96px] items-center gap-3 text-left"
                  aria-label={`${experimentLabel(x.id)}: ${s.mean.toFixed(1)}% plus or minus ${s.sd.toFixed(1)}`}>
                  <span className={`${on ? "text-gold" : "text-cream"}`}>
                    <span className="block font-vt text-[18px] leading-[0.95]">{EXPERIMENTS[x.id].name}</span>
                  </span>
                  <span className="relative h-7 border-[3px] border-ink bg-navy2">
                    <span className={`absolute inset-y-0 left-0 step-bar ${on ? "bg-gold" : metric === "joint" ? "bg-teal" : "bg-lilac"}`} style={{ width: `${s.mean}%` }} />
                    <span className="absolute top-1/2 h-[3px] -translate-y-1/2 bg-cream step-bar" style={{ left: `${Math.max(0, s.mean - s.sd)}%`, width: `${Math.min(100, s.mean + s.sd) - Math.max(0, s.mean - s.sd)}%` }} />
                    <span className="absolute inset-y-0 w-[3px] bg-cream step-bar" style={{ left: `${Math.max(0, s.mean - s.sd)}%` }} />
                    <span className="absolute inset-y-0 w-[3px] bg-cream step-bar" style={{ left: `calc(${Math.min(100, s.mean + s.sd)}% - 3px)` }} />
                  </span>
                  <span className="font-vt text-[22px] text-cream">{s.mean.toFixed(1)} ±{s.sd.toFixed(1)}</span>
                </button>
              );
            })}
            <div className="grid grid-cols-[84px_minmax(0,1fr)_96px] gap-3" aria-hidden>
              <span />
              <span className="flex justify-between font-vt text-[20px] text-muted-foreground"><span>0</span><span>50</span><span>100</span></span>
              <span />
            </div>
          </div>

          <div className="mt-6 border-4 border-ink bg-navy2 p-4">
            <p className="font-vt text-[22px] leading-tight text-pink">White Circle only vs Mixed prompts · original, ten seeds</p>
            <p className="mt-2">Mixed prompts got six more joint passes than White Circle only. Of working services, 166/199 (83.4%) vs 172/206 (83.5%) passed security.
              More services worked, and the observed share passing security among working services barely changed.</p>
          </div>

          <details className="mt-4 min-w-0 max-w-full border-4 border-ink bg-navy2 p-3">
            <summary className="cursor-pointer font-vt text-[22px] text-gold">Exact table (mean ± seed SD, %)</summary>
            <p className="mt-2 font-vt text-[20px] text-muted-foreground sm:hidden">Scroll across for all columns.</p>
            <div className="mt-3 overflow-x-auto" tabIndex={0} role="region" aria-label="Earlier model results">
              <table className="w-full min-w-[520px] text-left text-[16px]">
                <thead><tr className="font-vt text-[20px] text-teal"><th>Model</th><th>Original function</th><th>Original joint</th><th>Generated (earlier) function</th><th>Generated (earlier) joint</th></tr></thead>
                <tbody>
                  {MODELS.map((x) => (
                    <tr key={x.id} className="border-t-2 border-ink">
                      <th className="py-1 font-normal">{EXPERIMENTS[x.id].name}</th>
                      {(["original", "generated"] as const).flatMap((d) => (["functional", "joint"] as const).map((k) => (
                        <td key={d + k}>{x.scores[d][k].mean.toFixed(1)} ± {x.scores[d][k].sd.toFixed(1)}</td>
                      )))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
