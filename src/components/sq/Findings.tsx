import { useState, type ReactNode } from "react";
import { CUTOFFS_BY_STEP, TRUNCATION_TABLE, TOKEN_STUDY, JUDGES, GENERALIZATION, experimentLabel } from "@/data/superq";
import { SectionHead, Takeaway, PxButton, Terminal } from "./ui";
import { Step12Explorer } from "./Step12Explorer";

function Card({ letter, title, children }: { letter: string; title: string; children: ReactNode }) {
  return (
    <article className="mt-14">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center border-4 border-ink bg-pink font-pixel text-[12px] text-ink">{letter}</span>
        <h3 className="min-w-0 font-pixel text-[13px] leading-[1.6] text-cream sm:text-[15px]">{title}</h3>
      </div>
      <div className="mt-5">{children}</div>
    </article>
  );
}

function TieToy() {
  const [s, setS] = useState([2.5, 2.5, 2.5, 2.5]);
  const mean = s.reduce((a, b) => a + b, 0) / 4;
  const adv = s.map((x) => x - mean);
  const tied = adv.every((a) => Math.abs(a) < 1e-9);
  return (
    <Terminal title="grpo_toy · one prompt, four answers">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4">
          {s.map((v, i) => (
            <label key={i} className="block">
              <span className="flex justify-between font-vt text-[22px] text-cream"><span>Answer {i + 1} score</span><span className="text-gold">{v.toFixed(2)}</span></span>
              <input type="range" min={0} max={2.5} step={0.05} value={v} className="w-full accent-[var(--sq-gold)]"
                onChange={(e) => setS((p) => p.map((x, j) => (j === i ? Number(e.target.value) : x)))} />
            </label>
          ))}
          <div className="flex flex-wrap gap-2">
            <PxButton onClick={() => setS([2.5, 1.2, 0.4, 2.0])}>Example spread</PxButton>
            <PxButton onClick={() => setS([2.5, 2.5, 2.5, 2.5])}>Reset to tie</PxButton>
          </div>
        </div>
        <div>
          <p className="font-vt text-[22px] text-teal">Centered reward = score − group mean ({mean.toFixed(2)})</p>
          <div className="mt-3 space-y-3">
            {adv.map((a, i) => {
              const w = Math.min(50, (Math.abs(a) / 2.5) * 50);
              return (
                <div key={i} className="grid grid-cols-[28px_minmax(0,1fr)_64px] items-center gap-2">
                  <span className="font-vt text-[22px]">A{i + 1}</span>
                  <span className="relative h-6 border-[3px] border-ink bg-navy2">
                    <span className="absolute inset-y-0 left-1/2 w-[2px] bg-cream" />
                    <span className={`absolute inset-y-0 step-bar ${a >= 0 ? "bg-teal" : "bg-pink"}`} style={a >= 0 ? { left: "50%", width: `${w}%` } : { left: `${50 - w}%`, width: `${w}%` }} />
                  </span>
                  <span className="text-right font-vt text-[22px]">{a >= 0 ? "+" : ""}{a.toFixed(2)}</span>
                </div>
              );
            })}
          </div>
          <p className="mt-4 font-vt text-[22px] text-gold" aria-live="polite">{tied ? "All tied. No within-group preference, so this group teaches nothing." : "Higher answers get pushed up, lower ones down."}</p>
          <p className="mt-1 text-[14px] text-muted-foreground">Simplified illustration, before any scaling.</p>
        </div>
      </div>
    </Terminal>
  );
}

function CutoffGrid() {
  const [step, setStep] = useState<number | null>(null);
  const eight = CUTOFFS_BY_STEP.filter((c) => c === 8).length;
  const total = CUTOFFS_BY_STEP.reduce((a, b) => a + b, 0);
  const max = 192;
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="min-w-0">
        <p className="font-vt text-[22px] text-gold">Mixed prompts · 4K · 24 steps × 8 responses · pink = hit the 4,096 token cap</p>
        <div className="mt-3 grid grid-cols-[repeat(24,minmax(0,1fr))] gap-[2px] border-4 border-ink bg-ink p-[3px]" role="group" aria-label={`Cutoffs per step, ${total} of 192`}>
          {CUTOFFS_BY_STEP.map((c, i) => (
            <button key={i} type="button" aria-label={`Step ${i + 1}: ${c} of 8 cut off`} aria-pressed={step === i}
              onMouseEnter={() => setStep(i)} onFocus={() => setStep(i)} onClick={() => setStep(i)}
              className={`flex touch-manipulation flex-col gap-[2px] ${step === i ? "outline-2 outline-gold" : ""}`}>
              {Array.from({ length: 8 }, (_, k) => (
                <span key={k} className={`aspect-square w-full ${k >= 8 - c ? "bg-pink" : "bg-teal"}`} />
              ))}
            </button>
          ))}
        </div>
        <p className="mt-2 min-h-[28px] font-vt text-[22px]" aria-live="polite">
          {step === null ? `Total ${total}/${max} (${((total / max) * 100).toFixed(1)}%). ${eight}/24 steps had all eight cut off. Hover, tap or focus a column.` : `Step ${step + 1}: ${CUTOFFS_BY_STEP[step] ?? 0} of 8 responses hit the cap.`}
        </p>
        <p className="text-[16px] text-muted-foreground">Only 5/24 steps recorded a nonzero gradient.</p>
      </div>
      <div className="min-w-0">
        <p className="font-vt text-[22px] text-teal">All four runs</p>
        <p className="mt-1 font-vt text-[18px] leading-tight text-muted-foreground">Key: Text = White Circle only · Tests = Functional bonus · Joint = Joint bonus · Mixed = Mixed prompts</p>
        <table className="mt-2 w-full table-fixed text-left text-[14px] sm:text-[16px]">
          <thead><tr className="font-vt text-[18px] text-teal sm:text-[20px]"><th className="w-[24%]">Run</th><th className="w-[38%]">Cutoffs /192</th><th>Gradient steps /24</th></tr></thead>
          <tbody>
            {TRUNCATION_TABLE.map((r) => (
              <tr key={r.label} className="border-t-2 border-ink">
                <th className="py-2 font-normal">{r.label}</th>
                <td className="py-2 pr-2"><span className="mr-1 inline-block h-3 w-10 max-w-[60%] bg-navy2 align-middle sm:w-20"><span className="block h-full bg-pink step-bar" style={{ width: `${(r.cutoffs / 192) * 100}%` }} /></span>{r.cutoffs}</td>
                <td className="py-2"><span className="mr-1 inline-block h-3 w-10 max-w-[60%] bg-navy2 align-middle sm:w-20"><span className="block h-full bg-teal step-bar" style={{ width: `${(r.gradSteps / 24) * 100}%` }} /></span>{r.gradSteps}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-[16px] text-muted-foreground">Training limited output to 4,096 tokens. Evaluation allowed 16,384.</p>
      </div>
    </div>
  );
}

function TokenStudy() {
  const max = Math.max(...TOKEN_STUDY.map((t) => t.tokens));
  return (
    <div className="space-y-5">
      {TOKEN_STUDY.map((t) => (
        <div key={t.label}>
          <div className="flex flex-wrap justify-between gap-2 font-vt text-[22px]"><span>{t.label}</span>
            <span><span className="text-gold">{t.passes}/36 pass</span> · <span className={t.cuts ? "text-pink" : "text-teal"}>{t.cuts} cut</span></span></div>
          <div className="h-6 border-[3px] border-ink bg-navy2">
            <div className="h-full bg-lilac step-bar" style={{ width: `${(t.tokens / max) * 100}%` }} role="img" aria-label={`${t.tokens.toLocaleString("en-US")} output tokens`} />
          </div>
          <p className="font-vt text-[20px] text-muted-foreground">{t.tokens.toLocaleString("en-US")} output tokens</p>
        </div>
      ))}
      <div className="border-l-[6px] border-teal bg-navy3/60 px-4 py-3">
        <p className="text-[16px] text-cream">Both 4k runs passed 28 of 36. They shared 23 wins, and each passed five the other missed.</p>
        <p className="mt-2 text-[16px] text-cream">All 36 answers grew longer with partial credit. Total output rose 93.9%.</p>
      </div>
      <p className="text-[16px] text-muted-foreground">Matched step 12 validation study. 12 prompts × 3 seeds, same 16,384 evaluation cap. 4k and 16k are training limits. The 16k run also changed memory settings. This study measures function only.</p>
      <p className="text-[16px] text-muted-foreground">The 16k model hit the evaluation cap 10 times. The original 4k model passed nine of those attempts.</p>
    </div>
  );
}

function Heatmap() {
  const cells = [
    { r: "Benchmark clear", c: "WC clear", v: JUDGES.bClearWcClear, agree: true },
    { r: "Benchmark clear", c: "WC flag", v: JUDGES.bClearWcFlag, agree: false },
    { r: "Benchmark issue", c: "WC clear", v: JUDGES.bIssueWcClear, agree: false },
    { r: "Benchmark issue", c: "WC flag", v: JUDGES.bIssueWcFlag, agree: true },
  ];
  const max = 400;
  return (
    <div className="grid min-w-0 gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center">
      <div className="grid min-w-0 grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-1 sm:gap-[4px]" role="table" aria-label="Benchmark vs White Circle verdicts">
        <span />
        <span className="min-w-0 break-words text-center font-vt text-[17px] leading-tight text-teal sm:text-[20px]" role="columnheader">White Circle clear</span>
        <span className="min-w-0 break-words text-center font-vt text-[17px] leading-tight text-pink sm:text-[20px]" role="columnheader">White Circle flag</span>
        {[0, 1].map((ri) => (
          <div key={ri} className="contents" role="row">
            <span className="min-w-0 self-center break-words font-vt text-[17px] leading-tight sm:text-[20px]" role="rowheader">{ri === 0 ? "Benchmark clear" : "Benchmark issue"}</span>
            {cells.slice(ri * 2, ri * 2 + 2).map((c) => {
              const lvl = Math.ceil((c.v / max) * 4);
              const bg = c.agree ? ["bg-navy2", "bg-tealdark", "bg-tealdark", "bg-teal", "bg-teal"][lvl] : ["bg-navy2", "bg-lilac", "bg-lilac", "bg-pink", "bg-pink"][lvl];
              return (
                <div key={c.c} role="cell" className={`grid aspect-square min-w-0 place-items-center border-4 border-ink p-1 ${bg}`}>
                  <span className="min-w-0 text-center"><span className="block font-pixel text-[14px] text-ink sm:text-[20px]">{c.v}</span>
                    <span className="font-vt text-[16px] text-ink sm:text-[18px]">{c.agree ? "agree" : "disagree"}</span></span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <div className="min-w-0 space-y-3 text-[16px]">
        <p><span className="font-pixel text-[20px] text-gold">634/1,044</span> <span className="font-vt text-[22px]">agreed (60.7%)</span></p>
        <p><span className="font-pixel text-[20px] text-teal">κ 0.27</span> <span className="font-vt text-[22px]">overall Cohen's kappa</span></p>
        <p className="text-muted-foreground">1,980 responses across five models were scored by White Circle, the benchmark and an independent audit. Of 1,200 original responses, 1,044 services started and appear here. Not all of them worked.</p>
        <p className="text-cream">366/410 disagreements were flags from White Circle alone.</p>
        <p className="text-muted-foreground">White Circle sometimes expected a login where the task did not require one. A later clarification of authorization rules was checked on nine cases after {experimentLabel("b2")} was trained. It played no part in training the 4K model.</p>
      </div>
    </div>
  );
}

function General() {
  return (
    <div className="space-y-4">
      {GENERALIZATION.map((g) => (
        <div key={g.name} className="grid grid-cols-[minmax(0,1fr)] gap-1 sm:grid-cols-[160px_minmax(0,1fr)_140px] sm:items-center sm:gap-3">
          <span className="font-vt text-[22px]">{g.name} <span className="text-muted-foreground">· {g.n}</span></span>
          <span className="relative h-8 border-[3px] border-ink bg-navy2" role="img" aria-label={`${g.name}: Base model ${g.base}%, Mixed prompts · 4K ${g.b2}%`}>
            <span className="absolute left-0 top-0 h-1/2 bg-slate step-bar" style={{ width: `${g.base}%` }} />
            <span className="absolute bottom-0 left-0 h-1/2 bg-gold step-bar" style={{ width: `${g.b2}%` }} />
          </span>
          <span className="font-vt text-[22px]">{g.base} → <span className="text-gold">{g.b2}</span> <span className="text-pink">({(g.b2 - g.base).toFixed(1)})</span></span>
        </div>
      ))}
      <p className="flex flex-wrap gap-4 font-vt text-[20px]"><span><span className="mr-1 inline-block h-3 w-3 bg-slate" />Base model</span><span><span className="mr-1 inline-block h-3 w-3 bg-gold" />Mixed prompts · 4K</span><span className="text-muted-foreground">Accuracy %, single sample, 0 to 100</span></p>
    </div>
  );
}

export function Findings() {
  return (
    <section className="mx-auto mt-24 max-w-[1080px] px-4">
      <SectionHead id="findings" num="04" tab="Findings" tone="pink" title="Five things the logs showed" />
      <Card letter="A" title="What if every answer ties?">
        <TieToy />
        <Takeaway>Equal scores leave no within-group preference. {experimentLabel("s1")} averaged 2.49 of a possible 2.50, and 11/12 groups tied over its last six steps.</Takeaway>
      </Card>
      <Card letter="B" title={`${experimentLabel("b2")} hit the training cap on 178/192 responses (92.7%)`}>
        <CutoffGrid />
        <Takeaway>Mixed prompts scored highest on the extended test, yet only five steps had a nonzero gradient. The evaluation allowed four times as many output tokens as training.</Takeaway>
      </Card>
      <Card letter="C" title="Nearly twice the tokens, still 28 passes">
        <TokenStudy />
        <Step12Explorer />
      </Card>
      <Card letter="D" title="When the judges disagree">
        <Heatmap />
        <Takeaway>White Circle and the benchmark agreed on 634 of 1,044 services that started.</Takeaway>
      </Card>
      <Card letter="E" title="What changed on other tasks?">
        <General />
        <Takeaway>The largest observed drop was on first tool calls, from 86 to 79 correct out of 100.</Takeaway>
      </Card>
    </section>
  );
}
