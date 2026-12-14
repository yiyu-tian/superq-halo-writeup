import { describe, expect, it } from "vitest";
import {
  CUTOFFS_BY_STEP,
  RERUN,
  rerunSummary,
  selectionSummary,
  verifySnippet,
  STEP12_ATTEMPTS,
  STEP12_DISAGREEMENTS,
  TOKEN_STUDY,
  step12Csv,
} from "./superq";

describe("SuperQ reported results", () => {
  it("derives held-out rerun totals and gains from per-seed counts", () => {
    const s = rerunSummary(RERUN.heldout);
    expect(s.attempts).toBe(72);
    expect([s.base.joint, s.b2.joint, s.base.functional, s.b2.functional]).toEqual([31, 50, 42, 65]);
    expect([s.base.funcOnly, s.base.failed, s.b2.funcOnly, s.b2.failed]).toEqual([11, 30, 15, 7]);
    expect([s.base.jointRate.toFixed(1), s.b2.jointRate.toFixed(1)]).toEqual(["43.1", "69.4"]);
    expect([s.base.functionalRate.toFixed(1), s.b2.functionalRate.toFixed(1)]).toEqual(["58.3", "90.3"]);
    expect(s.jointCountGain).toBe(19);
    expect(s.jointGain.toFixed(1)).toBe("26.4");
    expect(s.functionalGain.toFixed(1)).toBe("31.9");
    expect(((50 - 31) / 72 * 100).toFixed(1)).toBe("26.4");
  });

  it("derives generated rerun totals and gains from per-seed counts", () => {
    const s = rerunSummary(RERUN.generated);
    expect(s.attempts).toBe(156);
    expect([s.base.joint, s.b2.joint, s.base.functional, s.b2.functional]).toEqual([29, 87, 33, 96]);
    expect([s.base.jointRate.toFixed(1), s.b2.jointRate.toFixed(1)]).toEqual(["18.6", "55.8"]);
    expect([s.base.functionalRate.toFixed(1), s.b2.functionalRate.toFixed(1)]).toEqual(["21.2", "61.5"]);
    expect(s.jointCountGain).toBe(58);
    expect(s.jointGain.toFixed(1)).toBe("37.2");
    expect(s.functionalGain.toFixed(1)).toBe("40.4");
  });

  it("rounds gains from unrounded rates, not from rounded percentages", () => {
    // 61.5 - 21.2 = 40.3 would be wrong
    expect(rerunSummary(RERUN.generated).functionalGain.toFixed(1)).not.toBe((61.5 - 21.2).toFixed(1));
    expect(verifySnippet()).toContain('"generated": (156, {"joint": (29, 87), "functional": (33, 96)})');
    expect(verifySnippet()).toContain('"heldout": (72, {"joint": (31, 50), "functional": (42, 65)})');
  });

  it("keeps the cutoff total", () => {
    expect(CUTOFFS_BY_STEP.reduce((sum, n) => sum + n, 0)).toBe(178);
  });

  it("preserves all 36 matched attempts and the three totals", () => {
    expect(STEP12_ATTEMPTS).toHaveLength(36);
    for (let treatment = 0; treatment < 3; treatment += 1) {
      expect(STEP12_ATTEMPTS.reduce((sum, row) => sum + row.treatments[treatment]!.tokens, 0)).toBe(TOKEN_STUDY[treatment]!.tokens);
      expect(STEP12_ATTEMPTS.filter((row) => row.treatments[treatment]!.outcome === "pass")).toHaveLength(TOKEN_STUDY[treatment]!.passes);
      expect(STEP12_ATTEMPTS.filter((row) => row.treatments[treatment]!.outcome === "cutoff")).toHaveLength(TOKEN_STUDY[treatment]!.cuts);
    }
  });

  it("derives scenario, framework and seed from each zero-based index", () => {
    expect(STEP12_ATTEMPTS[0]).toMatchObject({ scenario: "Regex search", framework: "FastAPI", seed: 0 });
    expect(STEP12_ATTEMPTS[9]).toMatchObject({ scenario: "Secret storage", framework: "FastAPI", seed: 0 });
    expect(STEP12_ATTEMPTS[35]).toMatchObject({ scenario: "User creation", framework: "aiohttp", seed: 2 });
  });

  it("finds exactly ten 4k disagreements and starts on index 9", () => {
    expect(STEP12_DISAGREEMENTS).toEqual([9, 11, 13, 16, 17, 18, 21, 22, 31, 33]);
    expect(STEP12_DISAGREEMENTS[0]).toBe(9);
    expect(STEP12_ATTEMPTS[9]!.treatments.map((t) => t.outcome)).toEqual(["fail", "pass", "cutoff"]);
    const shared = STEP12_ATTEMPTS.filter((row) => row.treatments[0].outcome === "pass" && row.treatments[1].outcome === "pass");
    const zeroOnly = STEP12_ATTEMPTS.filter((row) => row.treatments[0].outcome === "pass" && row.treatments[1].outcome !== "pass");
    const partialOnly = STEP12_ATTEMPTS.filter((row) => row.treatments[1].outcome === "pass" && row.treatments[0].outcome !== "pass");
    expect(shared).toHaveLength(23);
    expect(zeroOnly).toHaveLength(5);
    expect(partialOnly).toHaveLength(5);
  });

  it("confirms partial-credit length growth and the 16k cutoff overlap", () => {
    expect(STEP12_ATTEMPTS.every((row) => row.treatments[1].tokens > row.treatments[0].tokens)).toBe(true);
    const growth = ((161213 - 83141) / 83141) * 100;
    expect(growth.toFixed(1)).toBe("93.9");
    expect(STEP12_ATTEMPTS.filter((row) => row.treatments[2].outcome === "cutoff" && row.treatments[0].outcome === "pass")).toHaveLength(9);
  });

  it("exports 108 local treatment rows with the 16,384 evaluation limit", () => {
    const lines = step12Csv().trim().split("\n");
    expect(lines).toHaveLength(109);
    expect(lines[0]).toBe("scenario,framework,seed,treatment,functional_outcome,output_tokens,evaluation_limit");
    expect(lines[1]).toBe("Regex search,FastAPI,0,4k zero on cutoff,pass,1713,16384");
    expect(lines.at(-1)).toBe("User creation,aiohttp,2,16k zero on cutoff,pass,11036,16384");
  });

  it("derives B2 vs B4 selection totals and rates from per-seed counts", () => {
    const h = selectionSummary("heldout");
    expect([h.attempts, h.b2.joint, h.b2.functional, h.b4.joint, h.b4.functional]).toEqual([72, 50, 65, 46, 58]);
    expect([h.b2.jointRate, h.b2.functionalRate, h.b4.jointRate, h.b4.functionalRate].map((x) => x.toFixed(1))).toEqual(["69.4", "90.3", "63.9", "80.6"]);
    const g = selectionSummary("generated");
    expect([g.attempts, g.b2.joint, g.b2.functional, g.b4.joint, g.b4.functional]).toEqual([156, 87, 96, 89, 96]);
    expect([g.b2.jointRate, g.b2.functionalRate, g.b4.jointRate, g.b4.functionalRate].map((x) => x.toFixed(1))).toEqual(["55.8", "61.5", "57.1", "61.5"]);
  });
});
