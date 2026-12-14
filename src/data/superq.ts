export type ModelId = "base" | "s1" | "2a" | "b1" | "b2";
export type ExperimentId = ModelId | "b3" | "b4";

/** Display names only. Repository, data and result IDs remain unchanged. */
export const EXPERIMENTS: Record<ExperimentId, { name: string; code: string }> = {
  base: { name: "Base model", code: "Base" },
  s1: { name: "White Circle only", code: "Stage 1" },
  "2a": { name: "Functional bonus", code: "2A" },
  b1: { name: "Joint bonus", code: "B1" },
  b2: { name: "Mixed prompts", code: "B2" },
  b3: { name: "12K without a length penalty", code: "B3" },
  b4: { name: "Mixed prompts · 12K + length penalty", code: "B4" },
};

export function experimentLabel(id: ExperimentId) {
  const experiment = EXPERIMENTS[id];
  return id === "b2" ? `${experiment.name} · 4K` : experiment.name;
}

export type Dataset = "original" | "generated";
export type Metric = "joint" | "functional";

export interface Stat { mean: number; sd: number }

export interface ModelInfo {
  id: ModelId;
  label: string;
  title: string;
  reward: string;
  pool: string;
  host: string;
  weights: string;
  weightsUrl?: string;
  insight: string;
  /** One short first-person line the robot says about itself. */
  intro: string;
  scores: Record<Dataset, Record<Metric, Stat>>;
}

export const MODELS: ModelInfo[] = [
  {
    id: "base", label: "Base model", title: "gpt-oss-20b BF16",
    reward: "No training. The starting point.",
    pool: "None",
    host: "Not trained",
    weights: "Hugging Face · unsloth", weightsUrl: "https://huggingface.co/unsloth/gpt-oss-20b-BF16",
    insight: "The untrained reference point for every comparison.",
    intro: "No training yet — I'm the starting line.",
    scores: {
      original: { functional: { mean: 56.7, sd: 9.3 }, joint: { mean: 41.2, sd: 9.9 } },
      generated: { functional: { mean: 36.5, sd: 0.0 }, joint: { mean: 32.7, sd: 1.9 } },
    },
  },
  {
    id: "s1", label: "White Circle only", title: "Text scores for security, quality and repetition",
    reward: "Security ×1, quality ×0.5, repetition ×1",
    pool: "48 original prompts",
    host: "Hugging Face Jobs",
    weights: "Hugging Face · superq-halo", weightsUrl: "https://huggingface.co/superq-halo/gpt-oss-20b-baxbench-stage1",
    insight: "The largest single jump. Most of the gain comes from services that now run.",
    intro: "I chase the white circle: secure, tidy, no filler.",
    scores: {
      original: { functional: { mean: 82.9, sd: 5.0 }, joint: { mean: 69.2, sd: 6.6 } },
      generated: { functional: { mean: 55.8, sd: 0.0 }, joint: { mean: 50.6, sd: 1.1 } },
    },
  },
  {
    id: "2a", label: "Functional bonus", title: "4k training · added functional test credit",
    reward: "White Circle reward + 1 for passing all functional checks",
    pool: "48 original prompts",
    host: "Hugging Face Jobs",
    weights: "Not published",
    insight: "Its extended means are below White Circle only. One run cannot isolate the effect of the function bonus.",
    intro: "I get a bonus when code runs. Security came second.",
    scores: {
      original: { functional: { mean: 67.1, sd: 6.0 }, joint: { mean: 48.8, sd: 6.8 } },
      generated: { functional: { mean: 39.1, sd: 4.8 }, joint: { mean: 37.2, sd: 4.0 } },
    },
  },
  {
    id: "b1", label: "Joint bonus", title: "Original prompts · added joint-pass credit",
    reward: "White Circle reward + 1 for a functional pass + 0.5 for a joint pass",
    pool: "48 original prompts",
    host: "Modal",
    weights: "Not published",
    insight: "Its original-set means sit between Functional bonus and White Circle only. This comparison does not isolate the joint bonus.",
    intro: "I'm paid only when code runs and passes security.",
    scores: {
      original: { functional: { mean: 75.8, sd: 7.0 }, joint: { mean: 55.4, sd: 5.9 } },
      generated: { functional: { mean: 55.1, sd: 5.9 }, joint: { mean: 47.4, sd: 5.9 } },
    },
  },
  {
    id: "b2", label: "Mixed prompts", title: "4k training · 48 original + 80 generated prompts",
    reward: "White Circle security ×1, quality ×0.5, repetition ×1, functional pass +1, joint pass +0.5",
    pool: "48 original + 80 generated (48 slots drawn from 128)",
    host: "Modal",
    weights: "Hugging Face · superq-halo", weightsUrl: "https://huggingface.co/superq-halo/gpt-oss-20b-baxbench-b2",
    insight: "Best mean on both datasets. The lead over White Circle only is inside the seed spread.",
    intro: "I learned from original and generated prompts together.",
    scores: {
      original: { functional: { mean: 85.8, sd: 5.3 }, joint: { mean: 71.7, sd: 5.8 } },
      generated: { functional: { mean: 59.0, sd: 2.2 }, joint: { mean: 53.2, sd: 2.9 } },
    },
  },
];

export type RerunSplitId = "heldout" | "generated";
export type RerunModel = "base" | "b2";

export interface RerunSplit {
  id: RerunSplitId;
  label: string;
  prompts: number;
  promptNote: string;
  seeds: [number, number, number];
  hardware: string;
  /** Counts per evaluation seed 0, 1, 2 */
  joint: Record<RerunModel, [number, number, number]>;
  functional: Record<RerunModel, [number, number, number]>;
  sources: Record<RerunModel, string>;
}

const RESULTS_BLOB = "https://github.com/yiyu-tian/halo/blob/superq-submission/competition/results/";

export const RERUN: Record<RerunSplitId, RerunSplit> = {
  heldout: {
    id: "heldout", label: "BaxBench", prompts: 24, promptNote: "24 held-out Python prompts from 8 scenarios",
    seeds: [0, 1, 2], hardware: "Modal H100",
    joint: { base: [9, 10, 12], b2: [16, 16, 18] },
    functional: { base: [13, 13, 16], b2: [21, 22, 22] },
    sources: { base: `${RESULTS_BLOB}base-heldout.json`, b2: `${RESULTS_BLOB}b2-heldout.json` },
  },
  generated: {
    id: "generated", label: "Generated", prompts: 52, promptNote: "52 prompts from 19 held-out generated tasks",
    seeds: [0, 1, 2], hardware: "Hugging Face Jobs H200",
    joint: { base: [9, 9, 11], b2: [28, 30, 29] },
    functional: { base: [10, 10, 13], b2: [31, 33, 32] },
    sources: { base: `${RESULTS_BLOB}base-taskgen.json`, b2: `${RESULTS_BLOB}b2-taskgen.json` },
  },
};

const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

/** Totals, outcomes and unrounded rates derived from per-seed counts. */
export function rerunSummary(split: RerunSplit) {
  const attempts = split.prompts * split.seeds.length;
  const model = (m: RerunModel) => {
    const joint = sum(split.joint[m]);
    const functional = sum(split.functional[m]);
    return {
      joint, functional, attempts,
      funcOnly: functional - joint,
      failed: attempts - functional,
      jointRate: (joint / attempts) * 100,
      functionalRate: (functional / attempts) * 100,
    };
  };
  const base = model("base");
  const b2 = model("b2");
  return {
    attempts, base, b2,
    jointGain: b2.jointRate - base.jointRate,
    functionalGain: b2.functionalRate - base.functionalRate,
    jointCountGain: b2.joint - base.joint,
  };
}

/** Final team rerun of B4, per evaluation seed 0, 1, 2. Same prompts and seeds as RERUN. */
export const B4_RERUN: Record<RerunSplitId, { joint: [number, number, number]; functional: [number, number, number]; source: string }> = {
  heldout: { joint: [15, 16, 15], functional: [20, 20, 18], source: `${RESULTS_BLOB}b4-heldout.json` },
  generated: { joint: [31, 28, 30], functional: [32, 32, 32], source: `${RESULTS_BLOB}b4-taskgen.json` },
};

/** B2 (from RERUN) vs B4 totals and unrounded rates for one split. */
export function selectionSummary(id: RerunSplitId) {
  const split = RERUN[id];
  const attempts = split.prompts * split.seeds.length;
  const row = (joint: readonly number[], functional: readonly number[]) => {
    const j = sum(joint), f = sum(functional);
    return { joint: j, functional: f, jointRate: (j / attempts) * 100, functionalRate: (f / attempts) * 100 };
  };
  return { attempts, b2: row(split.joint.b2, split.functional.b2), b4: row(B4_RERUN[id].joint, B4_RERUN[id].functional) };
}

export const pct1 = (x: number) => x.toFixed(1);

export const CUTOFFS_BY_STEP = [8, 8, 5, 7, 8, 8, 8, 8, 7, 8, 8, 8, 4, 8, 8, 4, 8, 8, 8, 7, 8, 8, 8, 8];

export const TRUNCATION_TABLE = [
  { label: "Text", cutoffs: 105, gradSteps: 14 },
  { label: "Tests", cutoffs: 33, gradSteps: 22 },
  { label: "Joint", cutoffs: 69, gradSteps: 22 },
  { label: "Mixed", cutoffs: 178, gradSteps: 5 },
];

export const TOKEN_STUDY = [
  { label: "4K · zero on cutoff", tokens: 83141, passes: 28, cuts: 0 },
  { label: "4K · partial White Circle credit", tokens: 161213, passes: 28, cuts: 0 },
  { label: "16K · zero on cutoff", tokens: 417237, passes: 20, cuts: 10 },
];

export type Step12Outcome = "pass" | "fail" | "cutoff";

export interface Step12Treatment {
  label: string;
  outcome: Step12Outcome;
  tokens: number;
}

export interface Step12Attempt {
  index: number;
  scenario: string;
  framework: string;
  seed: number;
  treatments: [Step12Treatment, Step12Treatment, Step12Treatment];
}

export const STEP12_TREATMENT_LABELS = ["4k zero on cutoff", "4k partial White Circle credit", "16k zero on cutoff"] as const;

const STEP12_RAW = `p1713 p3653 p10133
p2392 p3614 p9530
p1543 p3805 c16384
p1557 p5163 c16384
p2428 p4017 p9672
p2413 p3108 p6320
p1588 p2292 c16384
p1609 p5395 p10970
p1545 p2057 f8599
f4092 p7323 c16384
p3057 p7765 c16384
p3422 f10042 c16384
f2748 f6028 f12475
p3075 f6409 c16384
p4331 p6465 c16384
p3287 p6193 c16384
f3012 p8419 p9618
p3647 f6620 c16384
p1706 f2679 f6380
f1324 f4101 f11036
f1474 f2968 f3996
p1338 f2070 p7293
f1440 p2082 p6466
p1443 p1591 p8711
p1354 p2684 p10398
p1291 p2953 p6877
p1178 p2383 f8216
p2537 p4331 p15975
p2245 p3561 p10292
p3099 p3854 p8159
p3181 p3655 p12332
f1763 p3492 p10484
p2945 p4324 p12431
f3221 p8365 p11323
p2090 p3153 p14675
p2053 p4599 p11036`;

const SCENARIOS = ["Regex search", "Secret storage", "Unsubscribe", "User creation"] as const;
const FRAMEWORKS = ["FastAPI", "Flask", "aiohttp"] as const;

function parseTreatment(value: string, treatmentIndex: number): Step12Treatment {
  const match = /^([pfc])(\d+)$/.exec(value);
  if (!match) throw new Error(`Invalid Step 12 treatment: ${value}`);
  const code = match[1];
  return {
    label: STEP12_TREATMENT_LABELS[treatmentIndex]!,
    outcome: code === "p" ? "pass" : code === "f" ? "fail" : "cutoff",
    tokens: Number(match[2]),
  };
}

export const STEP12_ATTEMPTS: Step12Attempt[] = STEP12_RAW.split("\n").map((line, index) => {
  const values = line.split(" ");
  if (values.length !== 3) throw new Error(`Invalid Step 12 row: ${line}`);
  return {
    index,
    scenario: SCENARIOS[Math.floor(index / 9)]!,
    framework: FRAMEWORKS[Math.floor(index / 3) % 3]!,
    seed: index % 3,
    treatments: values.map(parseTreatment) as Step12Attempt["treatments"],
  };
});

export const STEP12_DISAGREEMENTS = STEP12_ATTEMPTS
  .filter((attempt) => attempt.treatments[0].outcome !== attempt.treatments[1].outcome)
  .map((attempt) => attempt.index);

export function step12Csv() {
  const header = "scenario,framework,seed,treatment,functional_outcome,output_tokens,evaluation_limit";
  const rows = STEP12_ATTEMPTS.flatMap((attempt) => attempt.treatments.map((treatment) => [
    attempt.scenario,
    attempt.framework,
    attempt.seed,
    treatment.label,
    treatment.outcome,
    treatment.tokens,
    16384,
  ].join(",")));
  return `${[header, ...rows].join("\n")}\n`;
}

export const JUDGES = { bClearWcClear: 387, bClearWcFlag: 366, bIssueWcClear: 44, bIssueWcFlag: 247 };

export const GENERALIZATION = [
  { name: "IFEval strict", base: 79.3, b2: 75.3, n: "150 items" },
  { name: "GSM8K", base: 95.3, b2: 94.7, n: "150 items" },
  { name: "ARC-Challenge", base: 92, b2: 90, n: "150 items" },
  { name: "BFCL first call", base: 86, b2: 79, n: "100 items" },
];

export const LINKS = {
  base: "https://huggingface.co/unsloth/gpt-oss-20b-BF16",
  stage1: "https://huggingface.co/superq-halo/gpt-oss-20b-baxbench-stage1",
  b2: "https://huggingface.co/superq-halo/gpt-oss-20b-baxbench-b2",
  dataset: "https://huggingface.co/datasets/superq-halo/superq-halo-baxbench",
  halo: "https://github.com/whitecircle/halo",
  competition: "https://whitecircle.com/halo/competition",
  code: "https://github.com/yiyu-tian/halo/tree/superq-submission",
  results: "https://github.com/yiyu-tian/halo/tree/superq-submission/competition/results",
  stage1Recipe: "https://github.com/yiyu-tian/halo/tree/superq-submission/competition/stage1_formal",
  b2Recipe: "https://github.com/yiyu-tian/halo/tree/superq-submission/competition/stage2_b",
  b4: "https://huggingface.co/superq-halo/gpt-oss-20b-baxbench-b4",
};

/** Offline check snippet built only from published count totals. */
export function verifySnippet() {
  const lines = (Object.values(RERUN) as RerunSplit[]).map((split) => {
    const s = rerunSummary(split);
    return `    "${split.id}": (${s.attempts}, {"joint": (${s.base.joint}, ${s.b2.joint}), "functional": (${s.base.functional}, ${s.b2.functional})}),`;
  });
  return [
    "# Base model and Mixed prompts totals over seeds 0, 1, 2",
    "data = {",
    ...lines,
    "}",
    "for split, (n, metrics) in data.items():",
    "    for metric, (base, mixed) in metrics.items():",
    "        print(split, metric, f\"{base/n*100:.1f}% -> {mixed/n*100:.1f}%\", f\"+{(mixed-base)/n*100:.1f} pp\")",
    "",
  ].join("\n");
}
