import { describe, expect, it } from "vitest";

import {
  BYTES_PER_TOKEN,
  estimateTokens,
  PROXY_UNCERTAINTY,
} from "../../skills/agent-skill-authoring/scripts/token-estimate.mjs";

describe("token-estimate.mjs", () => {
  describe("BYTES_PER_TOKEN", () => {
    it("is a positive number", () => {
      expect(typeof BYTES_PER_TOKEN).toBe("number");
      expect(BYTES_PER_TOKEN).toBeGreaterThan(0);
    });

    it("uses the divisor selected for the 29-parent calibration", () => {
      expect(BYTES_PER_TOKEN).toBe(4.76);
    });
  });

  describe("PROXY_UNCERTAINTY", () => {
    it("is the display string both reports interpolate", () => {
      expect(PROXY_UNCERTAINTY).toBe("29 source SKILL.md files at 7259ba3 vs o200k_base: signed error −15.71% to +10.30%, mean absolute error 4.54%");
    });
  });

  describe("estimateTokens()", () => {
    it("divides bytes by the shared divisor", () => {
      expect(estimateTokens(4_760)).toBe(1_000);
    });

    it("rounds to the nearest whole token", () => {
      expect(estimateTokens(1)).toBe(0);
      expect(estimateTokens(3)).toBe(1);
      expect(Number.isInteger(estimateTokens(12_345))).toBe(true);
    });

    it("estimates zero for an empty document", () => {
      expect(estimateTokens(0)).toBe(0);
    });

    it("grows monotonically with size", () => {
      const sizes = [0, 100, 1_000, 10_000, 100_000];
      const estimates = sizes.map(estimateTokens);

      expect(estimates).toEqual([...estimates].sort((a, b) => a - b));
    });

    it("is consistent with dividing by the exported divisor", () => {
      // the claim both reports make to their readers: the bytes shown and the
      // token figure shown are related by the divisor they name.
      for (const bytes of [1, 999, 31_647, 791_627]) {
        expect(estimateTokens(bytes)).toBe(Math.round(bytes / BYTES_PER_TOKEN));
      }
    });
  });
});
