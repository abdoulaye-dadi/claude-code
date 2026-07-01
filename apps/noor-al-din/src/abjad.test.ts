import { describe, expect, test } from "bun:test";
import { buildWafq, computeAbjad, normalizeDigits, stripDiacritics } from "./abjad";

describe("computeAbjad", () => {
  test("sums the classic mashriqī values", () => {
    // محمد = م(40) + ح(8) + م(40) + د(4) = 92
    expect(computeAbjad("محمد").total).toBe(92);
    // الله = ا(1) + ل(30) + ل(30) + ه(5) = 66
    expect(computeAbjad("الله").total).toBe(66);
    // رحمن = ر(200) + ح(8) + م(40) + ن(50) = 298
    expect(computeAbjad("رحمن").total).toBe(298);
  });

  test("ignores diacritics and unknown characters", () => {
    expect(computeAbjad("مُحَمَّد").total).toBe(92);
    expect(computeAbjad("محمد 123 !").total).toBe(92);
  });

  test("returns a per-letter breakdown", () => {
    const { breakdown } = computeAbjad("بج");
    expect(breakdown).toEqual([
      { ch: "ب", val: 2 },
      { ch: "ج", val: 3 },
    ]);
  });
});

describe("normalizeDigits", () => {
  test("converts Arabic-Indic digits to ASCII", () => {
    expect(normalizeDigits("٢٩٨")).toBe("298");
    expect(normalizeDigits("۱۲۳")).toBe("123");
  });
});

describe("stripDiacritics", () => {
  test("removes harakāt and tatwīl", () => {
    expect(stripDiacritics("مُحَمَّد")).toBe("محمد");
    expect(stripDiacritics("رحـــمن")).toBe("رحمن");
  });
});

describe("buildWafq", () => {
  test("central cross always sums to V", () => {
    for (const V of [15, 92, 298, 1000]) {
      const { grid } = buildWafq(V);
      const midRow = grid[1][0] + grid[1][1] + grid[1][2];
      const midCol = grid[0][1] + grid[1][1] + grid[2][1];
      const diagA = grid[0][0] + grid[1][1] + grid[2][2];
      const diagB = grid[0][2] + grid[1][1] + grid[2][0];
      expect(midRow).toBe(V);
      expect(midCol).toBe(V);
      expect(diagA).toBe(V);
      expect(diagB).toBe(V);
    }
  });

  test("is a perfect magic square when V is divisible by 3", () => {
    const { grid, isPerfect } = buildWafq(261); // 87 × 3
    expect(isPerfect).toBe(true);
    const lines = [
      grid[0][0] + grid[0][1] + grid[0][2],
      grid[2][0] + grid[2][1] + grid[2][2],
      grid[0][0] + grid[1][0] + grid[2][0],
      grid[0][2] + grid[1][2] + grid[2][2],
    ];
    for (const s of lines) expect(s).toBe(261);
  });

  test("peripheral lines carry V - r when V is not divisible by 3", () => {
    const { sumOther, r } = buildWafq(298); // 298 mod 3 = 1
    expect(r).toBe(1);
    expect(sumOther).toBe(297);
  });
});
