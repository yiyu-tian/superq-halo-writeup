import { useState } from "react";
import { EXPERIMENTS, RERUN, experimentLabel, rerunSummary, pct1, type RerunSplitId } from "@/data/superq";
import { Panel } from "./ui";

type Cat = "joint" | "funcOnly" | "failed";
const CATS: { id: Cat; label: string; cls: string }[] = [
  { id: "joint", label: "Joint pass", cls: "bg-teal" },
  { id: "funcOnly", label: "Function only", cls: "stripes" },
  { id: "failed", label: "Function failed", cls: "bg-slate" },
];
const SPLITS: RerunSplitId[] = ["heldout", "generated"];
const signed = (x: number) => `${x >= 0 ? "+" : ""}${pct1(x)} pp`;

type Counts = Record<Cat, number>;

function Grid({ name, counts, total, focus, small }: { name: string; counts: Counts; total: number; focus: Cat | null; small: boolean }) {
  const cells: Cat[] = [];
  for (const c of CATS) for (let i = 0; i < counts[c.id]; i++) cells.push(c.id);
  return (
    <div role="img" aria-label={`${name}: ${counts.joint} joint pass, ${counts.funcOnly} function only, ${counts.failed} function failed, of ${total}`}
      className={`mx-auto grid grid-cols-12 border-4 border-ink bg-ink p-[3px] ${small ? "max-w-[300px] gap-[2px]" : "max-w-[380px] gap-[3px]"}`}>
      {cells.map((c, i) => {
        const cat = CATS.find((x) => x.id === c);
        const dim = focus !== null && focus !== c;
        return <span key={i} className={`aspect-square step-bar ${cat?.cls ?? ""} ${dim ? "opacity-20" : ""}`} />;
      })}
    </div>
  );
}

export function FirstResult() {
  const [focus, setFocus] = useState<Cat | null>(null);
  const [splitId, setSplitId] = useState<RerunSplitId>("heldout");
  const split = RERUN[splitId];
  const s = rerunSummary(split);
  const n = s.attempts;
  const counts = (m: typeof s.base): Counts => ({ joint: m.joint, funcOnly: m.funcOnly, failed: m.failed });
  const small = splitId === "generated";

  return (
    <section id="results" className="mx-auto mt-10 max-w-[1080px] scroll-mt-20 px-4">
      <Panel className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="bg-teal px-frame-sm px-3 py-1 font-vt text-[22px] leading-none text-ink">01 · Submission rerun</span>
          <span className="font-vt text-[22px] text-gold">Submission · {experimentLabel("b2")} · 3 seeds · <a href="#selection" className="text-teal underline">Why this model?</a></span>
        </div>
        <h2 className="mt-5 font-pixel text-[16px] leading-[1.6] text-cream sm:text-[22px]">
          {`Our model passed both checks on ${s.jointCountGain} more attempts.`}
        </h2>
        <p className="mt-3 max-w-[860px] text-muted-foreground">
          We fine-tuned gpt-oss-20b to write a Python service in one answer. A functional pass (pass@1) means it passed the functional tests. A joint pass (sec_pass@1) means that same answer also passed the benchmark’s security checks.
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2" role="group" aria-label="Test split">
          {SPLITS.map((id) => {
            const sp = RERUN[id];
            const ss = rerunSummary(sp);
            const on = id === splitId;
            return (
              <button key={id} type="button" aria-pressed={on} onClick={() => setSplitId(id)}
                className={`px-frame-sm px-press min-w-0 px-4 py-3 text-left ${on ? "bg-gold text-ink" : "bg-navy3 text-cream"}`}>
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-pixel text-[11px]">{sp.label}</span>
                  <span className="font-vt text-[20px]">{ss.attempts} attempts per model</span>
                </span>
                <span className="mt-2 block font-pixel text-[14px] sm:text-[17px]">{pct1(ss.base.jointRate)}% → {pct1(ss.b2.jointRate)}%</span>
                <span className="mt-1 block font-vt text-[20px]">Joint · {signed(ss.jointGain)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-end">
          {([{ name: EXPERIMENTS.base.name, c: s.base, color: "text-cream" }, null, { name: experimentLabel("b2"), c: s.b2, color: "text-gold" }] as const).map((g, i) =>
            g === null ? (
              <div key={i} className="hidden pb-24 font-pixel text-[28px] text-pink md:block" aria-hidden>▶</div>
            ) : (
              <div key={g.name} className="mx-auto w-full max-w-[380px] min-w-0">
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <span className="font-vt text-[25px] text-cream">{g.name}</span>
                  <span className={`font-pixel text-[26px] sm:text-[34px] ${g.color}`}>{pct1(g.c.jointRate)}%</span>
                </div>
                <Grid name={`${g.name}, ${split.label}`} counts={counts(g.c)} total={n} focus={focus} small={small} />
                <p className="mt-2 font-vt text-[22px] text-muted-foreground">Joint {g.c.joint}/{n} · functional {g.c.functional}/{n} ({pct1(g.c.functionalRate)}%)</p>
              </div>
            ),
          )}
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 font-vt text-[22px] min-[400px]:grid-cols-2">
          <div className="min-w-0 border-4 border-ink bg-navy3 p-3"><dt className="text-teal">Joint gain</dt><dd className="font-pixel text-[13px] text-cream sm:text-[16px]">{signed(s.jointGain)}</dd><dd className="text-muted-foreground">{s.base.joint} → {s.b2.joint} of {n}</dd></div>
          <div className="min-w-0 border-4 border-ink bg-navy3 p-3"><dt className="text-gold">Functional gain</dt><dd className="font-pixel text-[13px] text-cream sm:text-[16px]">{signed(s.functionalGain)}</dd><dd className="text-muted-foreground">{s.base.functional} → {s.b2.functional} of {n}</dd></div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Highlight an outcome">
          {CATS.map((c) => (
            <button key={c.id} type="button" aria-pressed={focus === c.id} onClick={() => setFocus(focus === c.id ? null : c.id)}
              className={`px-frame-sm px-press flex flex-wrap items-center gap-2 px-3 py-2 text-left font-vt text-[22px] leading-tight ${focus === c.id ? "bg-cream text-ink" : "bg-navy3 text-cream"}`}>
              <span className={`h-4 w-4 border-2 border-ink ${c.cls}`} />{c.label}
              <span className="font-pixel text-[10px]">{counts(s.base)[c.id]} → {counts(s.b2)[c.id]}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 font-vt text-[22px] text-cream">Select an outcome to highlight it. Select again to reset.</p>
        <p className="mt-1 min-h-[28px] font-vt text-[22px] text-gold" aria-live="polite">
          {focus
            ? `${split.label} · ${CATS.find((c) => c.id === focus)?.label}: Base model ${counts(s.base)[focus]}, Mixed prompts ${counts(s.b2)[focus]} of ${n}.`
            : `${split.label} · joint ${pct1(s.base.jointRate)}% → ${pct1(s.b2.jointRate)}%, functional ${pct1(s.base.functionalRate)}% → ${pct1(s.b2.functionalRate)}%.`}
        </p>

        <details className="mt-5 border-4 border-ink bg-navy3 p-3">
          <summary className="cursor-pointer font-vt text-[22px] text-gold">By seed · {split.label}</summary>
          <p className="mt-2 font-vt text-[18px] text-muted-foreground">Key: Base = Base model · 4K = Mixed prompts</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full table-fixed text-left text-[13px] leading-tight min-[400px]:table-auto min-[400px]:text-[16px] [&_td]:pl-1 min-[400px]:[&_td]:pl-2 [&_td]:text-right [&_td]:tabular-nums [&_th:not(:first-child)]:pl-1 min-[400px]:[&_th:not(:first-child)]:pl-2 [&_th:not(:first-child)]:text-right">
              <caption className="sr-only">{split.label} per-seed counts out of {split.prompts} prompts</caption>
              <thead><tr className="font-vt text-[18px] text-teal min-[400px]:text-[20px]"><th>Seed</th><th>Base joint</th><th>Base func.</th><th>4K joint</th><th>4K func.</th></tr></thead>
              <tbody>
                {split.seeds.map((seed, i) => (
                  <tr key={seed} className="border-t-2 border-ink">
                    <th className="py-1 font-normal">{seed}</th>
                    <td>{split.joint.base[i]}</td><td>{split.functional.base[i]}</td>
                    <td>{split.joint.b2[i]}</td><td>{split.functional.b2[i]}</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-ink text-gold"><th className="py-1 font-normal">Total</th><td>{s.base.joint}</td><td>{s.base.functional}</td><td>{s.b2.joint}</td><td>{s.b2.functional}</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-[16px] text-muted-foreground">Each seed attempts all {split.prompts} prompts once.</p>
          <ul className="mt-2 space-y-1 text-[16px]">
            {SPLITS.flatMap((id) => (["base", "b2"] as const).map((m) => {
              const url = RERUN[id].sources[m];
              return <li key={id + m}>▸ <a className="break-all text-teal underline" href={url} target="_blank" rel="noreferrer">{m === "base" ? "Base record" : "4K record"}</a> <span className="text-muted-foreground">{RERUN[id].label} · {experimentLabel(m)}</span></li>;
            }))}
          </ul>
        </details>

        <div className="mt-5 grid gap-2 border-t-4 border-ink pt-4 text-[16px] text-muted-foreground sm:grid-cols-2">
          <p><span className="text-cream">{split.label}:</span> {split.promptNote} × seeds 0, 1, 2 = {n} attempts per model. Up to 16,384 output tokens. Run on {split.hardware}.{splitId === "generated" ? " Generated training and test topics are disjoint but come from the same generator." : ""}</p>
          <p>We recovered counts from each seed’s rates. Gains use unrounded rates and are shown in percentage points (pp). Squares group outcomes, so positions do not pair individual answers. A pass only covers what the benchmark tested.</p>
        </div>
      </Panel>
    </section>
  );
}
