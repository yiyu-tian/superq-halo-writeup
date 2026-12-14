import { B4_RERUN, LINKS, RERUN, experimentLabel, pct1, selectionSummary, type RerunSplitId } from "@/data/superq";
import { Panel } from "./ui";
import { Star } from "./pixel";

const SPLITS: { id: RerunSplitId; note: string }[] = [
  { id: "heldout", note: "24 prompts × seeds 0/1/2 · primary test" },
  { id: "generated", note: "52 prompts × the same 3 seeds" },
];

function Bar({ model, rate, count, total }: { model: "4K" | "12K"; rate: number; count: number; total: number }) {
  const b2 = model === "4K";
  return (
    <div className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[32px_minmax(0,1fr)_auto]">
      <span className={`font-pixel text-[9px] ${b2 ? "text-gold" : "text-lilac"}`}>{model}</span>
      <div className="h-4 border-2 border-ink bg-navy">
        <div className={`step-bar h-full ${b2 ? "bg-gold" : "bg-lilac"}`} style={{ width: `${rate}%` }} />
      </div>
      <span className="col-start-2 font-vt text-[21px] leading-none text-cream sm:col-start-auto">
        {pct1(rate)}% <span className="text-muted-foreground">· {count}/{total}</span>
      </span>
    </div>
  );
}

export function Selection() {
  return (
    <section id="selection" aria-labelledby="selection-title" className="mx-auto mt-4 max-w-[1080px] scroll-mt-20 px-4">
      <Panel tone="navy3" className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-gold px-frame-sm px-3 py-1 font-vt text-[22px] leading-none text-ink">01b · Selection</span>
          <Star size={12} color="g" />
        </div>
        <h2 id="selection-title" className="mt-4 font-pixel text-[15px] leading-[1.6] text-cream sm:text-[19px]">Why we chose the 4K run</h2>
        <p className="mt-3 max-w-[860px] text-[16px]">
          We chose {experimentLabel("b2")} on our primary test, held-out BaxBench. It produced seven more working services than {experimentLabel("b4")}, and four more passed both checks. On generated prompts the two models tied on function, while the 12K run earned two more joint passes.
        </p>
        <p className="mt-2 max-w-[860px] text-[16px] text-cream">Both used the same mix of training prompts. 4K and 12K are training budgets. All evaluations used 16,384 output tokens.</p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-vt text-[20px]" aria-label="Experiment key">
          <span className="text-gold">■ Mixed prompts · 4K · 24 steps</span>
          <span className="text-lilac">■ 12K + length penalty · 64 steps</span>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {SPLITS.map(({ id, note }) => {
            const s = selectionSummary(id);
            return (
              <figure key={id} className="min-w-0 border-4 border-ink bg-navy2 p-4">
                <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="font-pixel text-[11px] text-cream">{RERUN[id].label}</span>
                  <span className="font-vt text-[20px] text-muted-foreground">{note}</span>
                </figcaption>
                {(["joint", "functional"] as const).map((m) => (
                  <div key={m} className="mt-3">
                    <div className="font-vt text-[21px] text-teal">{m === "joint" ? "Joint pass" : "Functional pass"}</div>
                    <div className="mt-1 space-y-1">
                      <Bar model="4K" rate={m === "joint" ? s.b2.jointRate : s.b2.functionalRate} count={s.b2[m]} total={s.attempts} />
                      <Bar model="12K" rate={m === "joint" ? s.b4.jointRate : s.b4.functionalRate} count={s.b4[m]} total={s.attempts} />
                    </div>
                  </div>
                ))}
              </figure>
            );
          })}
        </div>

        <p className="mt-4 max-w-[860px] text-[16px] text-muted-foreground">
          Final team rerun. Bars run on a 0 to 100% scale. Among working BaxBench services, 50 of 65 for the 4K run and 46 of 58 for the 12K run passed the security checks. The 4K run’s advantage was getting more services to work.
        </p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[16px]">
          <li>▸ <a className="text-teal underline" href={LINKS.b4} target="_blank" rel="noreferrer">12K + length penalty model</a></li>
          <li>▸ <a className="text-teal underline" href={B4_RERUN.heldout.source} target="_blank" rel="noreferrer">12K BaxBench record</a></li>
          <li>▸ <a className="text-teal underline" href={B4_RERUN.generated.source} target="_blank" rel="noreferrer">12K generated record</a></li>
        </ul>
        <a href="#compare" className="px-frame-sm px-press mt-6 inline-block bg-gold px-4 py-3 font-pixel text-[11px] text-ink">▼ Earlier five-model study</a>
      </Panel>
    </section>
  );
}
