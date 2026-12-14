import { Fragment, useState } from "react";
import { LINKS, experimentLabel, verifySnippet } from "@/data/superq";
import { SectionHead, Terminal, Panel } from "./ui";
import { Star, Wordmark } from "./pixel";

const BTN = "px-frame-sm px-press inline-block px-4 py-3 font-pixel text-[10px] text-ink";

const SPLITS = [
  { name: "Original Python prompts", rows: [["Train", 48, "bg-teal"], ["Validation", 12, "bg-lilac"], ["Held-out test", 24, "bg-gold"]] },
  { name: "Generated prompts", rows: [["Train", 80, "bg-teal"], ["Test", 52, "bg-gold"]] },
] as const;

const SETTINGS = [
  ["Trainer", "Halo GRPO, training seed 42"], ["Learning rate", "1e-6"], ["Per step", "2 prompts × 4 completions"],
  ["Training tokens", "2,560 input · 4,096 output"], ["Training hardware", "1 H200 for vLLM, 2 H200 for training"],
  ["Evaluation", "Seeds 0, 1, 2 · Harmony format, medium reasoning, temperature 1, top-p 1"],
  ["Eval tokens", "Up to 16,384 output · vLLM 0.32.0"],
];

const CHAIN = [
  { name: "Base model", detail: "gpt-oss-20b BF16, no training.", link: ["Base model", LINKS.base] },
  { name: `${experimentLabel("s1")} · step 24`, detail: "HF Jobs. Only White Circle security, quality and repetition rewards. 48 original prompts.", link: ["White Circle recipe", LINKS.stage1Recipe] },
  { name: `${experimentLabel("b2")} · step 24`, detail: "Modal. Adds functional pass and joint pass rewards. Sampled 48 prompt slots from a pool of 128.", link: ["Mixed prompts recipe", LINKS.b2Recipe] },
] as const;

function CopySnippet() {
  const [done, setDone] = useState<"" | "ok" | "fail">("");
  const code = verifySnippet();
  return (
    <div className="mt-4">
      <pre className="overflow-x-auto border-4 border-ink bg-ink p-3 text-[14px] leading-[1.5] text-cream"><code>{code}</code></pre>
      <button type="button" className={`${BTN} mt-3 bg-teal`}
        onClick={() => { if (!navigator.clipboard) { setDone("fail"); return; } void navigator.clipboard.writeText(code).then(() => setDone("ok"), () => setDone("fail")); }}>
        Copy Python check
      </button>
      <span className="ml-3 font-vt text-[22px] text-gold" aria-live="polite">{done === "ok" ? "Copied" : done === "fail" ? "Copy is unavailable here. Select the code above and copy it." : ""}</span>
    </div>
  );
}

const PLATFORMS = [
  { name: "Modal", what: "Hosted Joint bonus, Mixed prompts · 4K and 12K + length penalty training, sandboxes and the Base model and 4K BaxBench reruns on H100.", amount: "Snapshot: $145.07 monthly usage as of Dec 12, including other tasks" },
  { name: "Nebius Token Factory", what: "Task generation and review. moonshotai/Kimi-K3.1-Pro drafted specifications, prompts and test cases. deepseek-ai/DeepSeek-V4-Pro-0813 wrote reference implementations and negative controls. zai-org/GLM-5.4 independently reviewed the specifications.", amount: "Snapshot as of Dec 12: $75.26" },
  { name: "White Circle", what: "White Circle scored responses using 15 security policies, four quality policies and one repetition policy.", amount: "1,980 responses compared (a response count, not an API call count)" },
  { name: "Hugging Face", what: "Hosts the models and data. HF Jobs ran White Circle only and Functional bonus training, both 12K evaluations and all generated reruns on H200. Infrastructure outside the partner tracks.", amount: "760 training responses across four hosted runs" },
  { name: "Lovable", what: "One interactive research report with a five-model explorer, a Mixed prompts · 4K vs 12K + length penalty comparison, a reward simulator and 36 matched validation cases.", amount: "One site" },
];

export function Reproduce() {
  return (
    <section className="mx-auto mt-24 max-w-[1080px] px-4 pb-16">
      <SectionHead id="reproduce" num="05" tab="Reproduce & credits" tone="lilac" title="Models, data and settings" />

      <div className="flex flex-wrap gap-3">
        <a className={`${BTN} bg-lilac`} href={LINKS.code} target="_blank" rel="noreferrer">Public code</a>
        <a className={`${BTN} bg-lilac`} href={LINKS.results} target="_blank" rel="noreferrer">Evaluation records</a>
        <a className={`${BTN} bg-gold`} href={LINKS.b2} target="_blank" rel="noreferrer">Mixed prompts · 4K model</a>
        <a className={`${BTN} bg-teal`} href={LINKS.stage1} target="_blank" rel="noreferrer">White Circle only model</a>
        <a className={`${BTN} bg-cream`} href={LINKS.base} target="_blank" rel="noreferrer">Base model</a>
        <a className={`${BTN} bg-pink`} href={LINKS.dataset} target="_blank" rel="noreferrer">Study dataset</a>
      </div>

      <div className="mt-10">
        <h3 className="font-vt text-[25px] text-gold">Checkpoint chain</h3>
        <ol className="mt-3 grid gap-3 md:grid-cols-[repeat(3,minmax(0,1fr))]">
          {CHAIN.map((c, i) => (
            <li key={c.name} className="min-w-0 border-4 border-ink bg-navy2 p-4">
              <p className="font-pixel text-[10px] text-teal">{i > 0 ? "▶ " : ""}{c.name}</p>
              <p className="mt-2 text-[16px]">{c.detail}</p>
              <a className="mt-2 inline-block break-all text-[16px] text-teal underline" href={c.link[1]} target="_blank" rel="noreferrer">{c.link[0]}</a>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-[16px] text-muted-foreground">The held-out Mixed prompts · 4K rerun used the Modal step-24 checkpoint before its Hugging Face upload.</p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="font-vt text-[25px] text-gold">Data split by scenario</h3>
          {SPLITS.map((s) => {
            const total = s.rows.reduce((a, r) => a + r[1], 0);
            return (
              <div key={s.name} className="mt-4">
                <p className="font-vt text-[22px]">{s.name} · {total}</p>
                <div className="flex h-8 border-[3px] border-ink">
                  {s.rows.map(([l, n, c]) => (
                    <span key={l} className={`${c} grid place-items-center border-r-[3px] border-ink font-vt text-[20px] text-ink last:border-r-0`} style={{ width: `${(n / total) * 100}%` }}>{n}</span>
                  ))}
                </div>
                <p className="mt-1 font-vt text-[20px] text-muted-foreground">{s.rows.map(([l, n]) => `${l} ${n}`).join(" · ")}</p>
              </div>
            );
          })}
          <p className="mt-4 text-[16px] text-muted-foreground">We split 48 generated scenarios by topic. The 29 training scenarios supplied 80 prompts and the 19 test scenarios supplied 52. Both sets came from the same generator. We removed six overlaps with the original holdout during curation.</p>
        </div>
        <Terminal title="settings · submitted Mixed prompts · 4K run">
          <dl className="grid grid-cols-1 min-[360px]:grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[16px]">
            {SETTINGS.map(([k, v]) => (<Fragment key={k}><dt className="font-vt text-[22px] text-teal">{k}</dt><dd>{v}</dd></Fragment>))}
          </dl>
        </Terminal>
      </div>

      <div className="mt-10 border-4 border-ink bg-navy2 p-5">
        <h3 className="font-vt text-[25px] text-gold">Check the numbers</h3>
        <ol className="mt-2 space-y-1 text-[16px]">
          <li>1. For each per_seed row, multiply tasks by sec_pass@1 or pass@1 and round to the nearest whole count.</li>
          <li>2. Sum each metric over seeds 0, 1 and 2 for each model.</li>
          <li>3. Divide by 72 for BaxBench or 156 for generated prompts. Compute gains before rounding the percentages.</li>
        </ol>
        <p className="mt-3 font-vt text-[22px] text-teal">(50 − 31) / 72 × 100 = 26.4 percentage points, rounded</p>
        <details className="mt-3">
          <summary className="cursor-pointer font-vt text-[22px] text-gold">Offline check in Python</summary>
          <CopySnippet />
        </details>
      </div>

      <Panel className="mt-10 p-5" tone="navy3">
        <h3 className="font-vt text-[25px] text-pink">Limitations</h3>
        <ul className="mt-2 space-y-2 text-[16px]">
          <li>▸ Each configuration was trained once. Seed spread covers evaluation only.</li>
          <li>▸ The 2.5-point lead for Mixed prompts · 4K over White Circle only is smaller than the across-seed standard deviations.</li>
          <li>▸ The 4K run had 178/192 training cutoffs and only 5/24 steps with a nonzero gradient.</li>
          <li>▸ BFCL first-call accuracy fell from 86/100 to 79/100.</li>
          <li>▸ A benchmark pass only covers what BaxBench tests.</li>
        </ul>
      </Panel>

      <div className="mt-4 border-4 border-dashed border-lilac bg-navy2 p-4 text-[16px]">
        <h3 className="font-vt text-[25px] text-lilac">12K + length penalty experiment</h3>
        <ul className="mt-1 space-y-1">
          <li>▸ Mixed prompts · 4K and <a className="text-teal underline" href={LINKS.b4} target="_blank" rel="noreferrer">12K + length penalty</a> are parallel branches from White Circle only, using the same 128-prompt pool.</li>
          <li>▸ The 4K run trained 24 steps capped at 4,096 output tokens.</li>
          <li>▸ The 12K run trained a full epoch (64 steps) with a 12,288-token cap and a length penalty over the final 2,048 tokens.</li>
          <li>▸ 12K without a length penalty (cancelled) was the planned no-penalty control. Budget stopped it before it produced a result. Several settings changed, so we cannot isolate the penalty's effect.</li>
          <li>▸ All evaluations used 16,384 output tokens. HF Jobs H200 ran both 12K evaluations and all generated reruns. Modal H100 ran the Base model and 4K BaxBench reruns.</li>
        </ul>
      </div>

      <div className="mt-10">
        <h3 className="font-vt text-[25px] text-gold">Credits</h3>
        <ul className="mt-2 grid gap-2 text-[16px] sm:grid-cols-2">
          <li>▸ <a className="text-teal underline" href={LINKS.halo} target="_blank" rel="noreferrer">Halo</a> by White Circle, the GRPO trainer, and the White Circle reward recipe</li>
          <li>▸ OpenAI gpt-oss-20b</li>
          <li>▸ <a className="text-teal underline" href={LINKS.base} target="_blank" rel="noreferrer">Unsloth BF16 release</a> of gpt-oss-20b</li>
          <li>▸ BaxBench, the secure backend benchmark</li>
          <li>▸ <a className="text-teal underline" href={LINKS.competition} target="_blank" rel="noreferrer">Halo Competition 2026</a></li>
        </ul>
      </div>

      <div className="mt-12">
        <h2 className="font-pixel text-[16px] text-cream sm:text-[20px]">Platforms used</h2>
        <div className="mt-5 space-y-3">
          {PLATFORMS.map((p) => (
            <div key={p.name} className="grid gap-2 border-4 border-ink bg-navy2 p-4 md:grid-cols-[200px_minmax(0,1fr)_260px]">
              <span className="font-pixel text-[11px] text-gold">{p.name}</span>
              <span className="text-[16px]">{p.what}</span>
              <span className="font-vt text-[22px] text-teal">{p.amount}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <h3 className="font-vt text-[25px] text-gold">Public links</h3>
        <ul className="mt-2 grid gap-1 text-[16px] sm:grid-cols-2">
          {([["Public code", LINKS.code], ["Evaluation records", LINKS.results], ["White Circle only recipe", LINKS.stage1Recipe], ["Mixed prompts · 4K recipe", LINKS.b2Recipe], ["Base model", LINKS.base], ["White Circle only", LINKS.stage1], ["Mixed prompts · 4K", LINKS.b2], ["Dataset", LINKS.dataset], ["12K + length penalty", LINKS.b4], ["Halo", LINKS.halo], ["Competition", LINKS.competition]] as const).map(([l, u]) => (
            <li key={l}>▸ <a className="break-all text-teal underline" href={u} target="_blank" rel="noreferrer">{l}</a> <span className="break-all text-muted-foreground">{[LINKS.b2, LINKS.b4, LINKS.stage1].some(h => h === u) ? "huggingface.co/superq-halo" : [LINKS.stage1Recipe, LINKS.b2Recipe].some(h => h === u) ? "github.com/yiyu-tian/halo" : u.replace("https://", "")}</span></li>
          ))}
        </ul>
      </div>

      <div className="mt-12 border-t-4 border-ink pt-6 text-[16px]">
        <p>Team lead: @yiyu-tian</p>
        <p>Team SuperQ · @yiyu-tian and @stzoozz</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t-4 border-ink bg-ink py-8">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-4 px-4">
        <Wordmark size={120} />
        <span className="flex items-center gap-2 font-vt text-[22px] text-muted-foreground"><Star size={10} className="sq-twinkle" /> Halo 2026 · built for the White Circle Halo Competition</span>
      </div>
    </footer>
  );
}
