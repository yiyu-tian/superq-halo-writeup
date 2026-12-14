import { useState } from "react";
import { experimentLabel, EXPERIMENTS, type ModelId } from "@/data/superq";
import { Avatar } from "./pixel";
import { SectionHead, Terminal } from "./ui";

const NODES: Record<ModelId, { name: string; from: string; recipe: string[]; data: string; host: string }> = {
  base: { name: EXPERIMENTS.base.name, from: "unsloth/gpt-oss-20b-BF16", recipe: ["No reward. Untrained starting point."], data: "None", host: "Not trained" },
  s1: { name: experimentLabel("s1"), from: "Base", recipe: ["White Circle security ×1", "Quality ×0.5", "Repetition ×1"], data: "48 original training prompts", host: "Hugging Face Jobs" },
  "2a": { name: `${experimentLabel("2a")} · 4k`, from: "White Circle only · step 24", recipe: ["White Circle reward", "+1 for passing all functional checks"], data: "48 original training prompts", host: "Hugging Face Jobs" },
  b1: { name: experimentLabel("b1"), from: "White Circle only · step 24", recipe: ["White Circle reward", "+1 for passing all functional checks", "+0.5 for a joint pass"], data: "48 original training prompts", host: "Modal" },
  b2: { name: experimentLabel("b2"), from: "White Circle only · step 24", recipe: ["White Circle security ×1", "Quality ×0.5", "Repetition ×1", "+1 for a functional pass", "+0.5 for a joint pass"], data: "48 original + 80 generated = 128 prompts. 48 slots sampled, less than one full pass.", host: "Modal" },
};

function Node({ id, sel, onSel }: { id: ModelId; sel: ModelId; onSel: (id: ModelId) => void }) {
  const on = id === sel;
  return (
    <button type="button" onClick={() => onSel(id)} aria-pressed={on}
      className={`px-press flex min-w-0 max-w-full items-center gap-2 border-4 bg-teal px-2 py-2 text-left ${on ? "border-gold" : "border-ink"} shadow-[4px_4px_0_var(--sq-ink)]`}>
      <Avatar id={id} size={32} className="shrink-0" />
      <span className="min-w-0 font-vt text-[20px] leading-tight text-ink">{NODES[id].name}</span>
    </button>
  );
}

export function Training() {
  const [sel, setSel] = useState<ModelId>("b2");
  const n = NODES[sel];
  return (
    <section className="mx-auto mt-24 max-w-[1080px] px-4">
      <SectionHead id="training" num="03" tab="Training" tone="teal" title="Three branches in the earlier study"
        lede={<><p><b className="text-cream">GRPO</b> in plain words: write four answers to the same prompt, compare their scores, then nudge the model toward the higher-scoring ones.</p><p className="mt-2 text-cream">A service can work and still violate a security requirement. We wanted a model that could do both jobs in one answer.</p></>} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative border-4 border-dashed border-tealdark p-5" role="group" aria-label="Training tree. Choose a node.">
          <div className="flex flex-col items-start gap-0">
            <Node id="base" sel={sel} onSel={setSel} />
            <span className="ml-8 h-6 w-[4px] bg-teal" aria-hidden />
            <Node id="s1" sel={sel} onSel={setSel} />
            <span className="ml-8 h-6 w-[4px] bg-teal" aria-hidden />
            <span className="ml-3 font-vt text-[20px] text-gold">step 24 checkpoint ▾</span>
            <div className="ml-8 border-l-4 border-teal pl-0">
              {(["2a", "b1", "b2"] as const).map((id) => (
                <div key={id} className="flex items-center py-2">
                  <span className="h-[4px] w-8 bg-teal" aria-hidden />
                  <Node id={id} sel={sel} onSel={setSel} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <Terminal title={`node: ${n.name}`}>
          <dl className="space-y-3 text-[16px] text-cream" aria-live="polite">
            <div><dt className="font-vt text-[22px] text-teal">Starts from</dt><dd>{n.from}</dd></div>
            <div><dt className="font-vt text-[22px] text-teal">Reward recipe</dt><dd><ul>{n.recipe.map((r) => <li key={r}>▸ {r}</li>)}</ul></dd></div>
            <div><dt className="font-vt text-[22px] text-teal">Training prompts</dt><dd>{n.data}</dd></div>
            <div><dt className="font-vt text-[22px] text-teal">Training host</dt><dd>{n.host}</dd></div>
            {sel !== "base" && <div><dt className="font-vt text-[22px] text-teal">Run size</dt><dd>Halo GRPO · 2 prompts per step × 4 answers × 24 steps = 192 responses</dd></div>}
          </dl>
        </Terminal>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ["White Circle", "Scores each answer for security, code quality and repetition."],
          ["Function credit", "A bonus when the service passes all its functional tests."],
          ["Joint credit", "A further bonus when it works and passes security in the same answer."],
        ].map(([t, d]) => (
          <div key={t} className="border-l-[6px] border-pink bg-navy2 p-3"><p className="font-vt text-[22px] text-pink">{t}</p><p className="text-[16px]">{d}</p></div>
        ))}
      </div>
    </section>
  );
}
