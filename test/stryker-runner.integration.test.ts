import { describe, it, expect } from "vitest";
import path from "path";
import { buildStrykerConfig } from "../src/core/stryker-config";
import { runMutationTest } from "../src/core/stryker-runner";

const DEMO_REPO = path.resolve("../mutation-demo");

const ACTIVE_STATUSES = [
  "Killed",
  "Survived",
  "NoCoverage",
  "Timeout",
  "CompileError",
  "RuntimeError",
];

const FAST_MODE_ACTIVE = new Set([
  "ConditionalExpression",
  "EqualityOperator",
  "LogicalOperator",
  "ArithmeticOperator",
]);

describe("runMutationTest", () => {
  it("runs real mutation testing against the mutation-demo fixture", async () => {
    const originalCwd = process.cwd();
    process.chdir(DEMO_REPO);

    let results;
    try {
      const config = buildStrykerConfig(["src/math.ts"], "fast");
      results = await runMutationTest(config);
    } finally {
      process.chdir(originalCwd);
    }

    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);

    for (const mutant of results) {
      expect(mutant.mutatorName).toBeDefined();
      expect(mutant.status).toBeDefined();
    }

    const activeMutants = results.filter((mutant) => mutant.status !== "Ignored");
    for (const mutant of activeMutants) {
      expect(ACTIVE_STATUSES).toContain(mutant.status);
    }

    expect(activeMutants.length).toBeGreaterThan(0);
    expect(results.some((mutant) => mutant.status === "Killed")).toBe(true);

    const ignoredMutants = results.filter((mutant) => mutant.status === "Ignored");
    expect(ignoredMutants.length).toBeGreaterThan(0);
    for (const mutant of ignoredMutants) {
      expect(FAST_MODE_ACTIVE.has(mutant.mutatorName)).toBe(false);
    }
  }, 120_000);
});
