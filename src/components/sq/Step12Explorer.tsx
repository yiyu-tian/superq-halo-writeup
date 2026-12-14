import { useState } from "react";
import {
  STEP12_ATTEMPTS,
  STEP12_DISAGREEMENTS,
  step12Csv,
  type Step12Outcome,
} from "@/data/superq";
import { PxButton } from "./ui";

const OUTCOME_LABEL: Record<Step12Outcome, string> = {
  pass: "Functional pass",
  fail: "Functional fail",
  cutoff: "Evaluation cutoff",
};

const OUTCOME_SYMBOL: Record<Step12Outcome, string> = {
  pass: "■",
  fail: "×",
  cutoff: "▲",
};

const OUTCOME_CLASS: Record<Step12Outcome, string> = {
  pass: "bg-teal",
  fail: "bg-pink",
  cutoff: "bg-gold",
};

function StatusMark({ outcome, label = false }: { outcome: Step12Outcome; label?: boolean }) {
  return (
    <span className={`inline-flex items-center justify-center gap-2 ${label ? "px-2 py-1" : "h-full w-full"} ${OUTCOME_CLASS[outcome]} text-ink`}>
      <span aria-hidden className={label ? "text-[14px] leading-none" : "text-[9px] leading-none sm:text-[11px]"}>{OUTCOME_SYMBOL[outcome]}</span>
      {label && <span className="font-vt text-[20px] leading-none">{outcome === "pass" ? "Pass" : outcome === "fail" ? "Fail" : "Cutoff"}</span>}
    </span>
  );
}

function downloadStep12Csv() {
  const blob = new Blob([step12Csv()], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "superq-step12-matched-attempts.csv";
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

export function Step12Explorer() {
  const [selected, setSelected] = useState(9);
  const attempt = STEP12_ATTEMPTS[selected] ?? STEP12_ATTEMPTS[9]!;
  const disagreementPosition = STEP12_DISAGREEMENTS.indexOf(selected);

  const nextDisagreement = () => {
    const next = STEP12_DISAGREEMENTS.find((index) => index > selected) ?? STEP12_DISAGREEMENTS[0]!;
    setSelected(next);
  };

  return (
    <div className="mt-7 border-4 border-ink bg-ink shadow-[6px_6px_0_var(--sq-ink)]">
      <div className="border-b-4 border-ink bg-tealdark px-4 py-2">
        <h4 className="font-pixel text-[12px] leading-[1.6] text-cream sm:text-[14px]">Same score, different wins</h4>
        <p className="mt-1 font-vt text-[20px] text-cream">Matched attempts · functional results only · evaluation limit 16,384</p>
      </div>

      <div className="p-3 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label="Outcome legend">
          {(["pass", "fail", "cutoff"] as const).map((outcome) => <StatusMark key={outcome} outcome={outcome} label />)}
          <span className="font-vt text-[20px] text-muted-foreground">Tile order: 4k zero / 4k partial / 16k zero</span>
        </div>

        <div className="mt-5 grid min-w-0 gap-6 md:grid-cols-[minmax(280px,0.85fr)_minmax(0,1.15fr)] md:items-start">
          <div className="min-w-0">
            <div className="grid grid-cols-6 gap-[3px] border-4 border-ink bg-navy2 p-[3px]" role="group" aria-label="36 matched validation attempts">
              {STEP12_ATTEMPTS.map((row) => {
                const on = row.index === selected;
                const status = row.treatments.map((t) => t.outcome).join(", ");
                return (
                  <button
                    key={row.index}
                    type="button"
                    aria-pressed={on}
                    aria-label={`Attempt ${row.index + 1}, ${row.scenario}, ${row.framework}, seed ${row.seed}. 4k zero ${row.treatments[0].outcome}, 4k partial ${row.treatments[1].outcome}, 16k zero ${row.treatments[2].outcome}. ${status}`}
                    onClick={() => setSelected(row.index)}
                    onFocus={() => setSelected(row.index)}
                    className={`grid aspect-square min-w-0 grid-cols-3 border-[3px] p-[2px] touch-manipulation ${on ? "border-gold bg-navy3" : "border-ink bg-navy"}`}
                  >
                    {row.treatments.map((treatment) => (
                      <span key={treatment.label} className="min-w-0 p-[1px]"><StatusMark outcome={treatment.outcome} /></span>
                    ))}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-vt text-[20px] text-muted-foreground">Select a tile by tap, click or focus. Gold marks the selected attempt.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <PxButton onClick={nextDisagreement}>Next disagreement</PxButton>
              <PxButton onClick={downloadStep12Csv}>Download CSV</PxButton>
            </div>
          </div>

          <div className="min-w-0 border-4 border-tealdark bg-navy2 p-4" aria-live="polite" aria-atomic="true">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
              <div className="min-w-0">
                <p className="font-pixel text-[10px] leading-[1.6] text-gold">ATTEMPT {String(selected + 1).padStart(2, "0")} / 36</p>
                <p className="mt-2 break-words font-vt text-[25px] leading-none text-cream">{attempt.scenario}</p>
              </div>
              <span className="shrink-0 bg-navy px-2 py-1 font-vt text-[20px] text-teal">Seed {attempt.seed}</span>
            </div>
            <p className="mt-2 font-vt text-[22px] text-muted-foreground">Framework: <span className="text-cream">{attempt.framework}</span></p>
            <p className="mt-1 font-vt text-[20px] text-gold">
              {disagreementPosition >= 0 ? `4k disagreement ${disagreementPosition + 1} of 10` : "The two 4k decisions agree"}
            </p>

            <div className="mt-4 space-y-4">
              {attempt.treatments.map((treatment) => (
                <div key={treatment.label}>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2">
                    <p className="min-w-0 font-vt text-[21px] leading-tight text-cream">{treatment.label}</p>
                    <p className="shrink-0 font-vt text-[20px] text-muted-foreground">{treatment.tokens.toLocaleString("en-US")} tokens</p>
                  </div>
                  <p className={`mt-1 font-vt text-[20px] ${treatment.outcome === "pass" ? "text-teal" : treatment.outcome === "fail" ? "text-pink" : "text-gold"}`}>
                    {OUTCOME_LABEL[treatment.outcome]}
                  </p>
                  <div className="mt-1 h-4 border-2 border-ink bg-navy" role="img" aria-label={`${treatment.label}: ${treatment.tokens.toLocaleString("en-US")} output tokens out of 16,384`}>
                    <div className={`h-full step-bar ${OUTCOME_CLASS[treatment.outcome]}`} style={{ width: `${(treatment.tokens / 16384) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 border-t-2 border-tealdark pt-3 text-[14px] text-muted-foreground">4k and 16k describe training limits. Every answer here was evaluated with a 16,384-token limit.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
