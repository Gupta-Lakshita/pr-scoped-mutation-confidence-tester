import { describe, it, expect } from "vitest";
import { buildStrykerConfig } from "../src/core/stryker-config";

const NON_FAST_MUTATORS = [
  "ArrayDeclaration",
  "ArrowFunction",
  "AssignmentOperator",
  "BlockStatement",
  "BooleanLiteral",
  "MethodExpression",
  "ObjectLiteral",
  "OptionalChaining",
  "Regex",
  "StringLiteral",
  "UnaryOperator",
  "UpdateOperator",
];

const FAST_ACTIVE_MUTATORS = [
  "ConditionalExpression",
  "EqualityOperator",
  "LogicalOperator",
  "ArithmeticOperator",
];

describe("buildStrykerConfig", () => {
  it("excludes no mutations in full mode", () => {
    const config = buildStrykerConfig(["src/math.ts"], "full");
    expect(config.mutator?.excludedMutations).toEqual([]);
  });

  it("keeps the mutate array identical to the input in full mode", () => {
    const files = ["src/math.ts", "src/validation.ts"];
    const config = buildStrykerConfig(files, "full");
    expect(config.mutate).toEqual(files);
  });

  it("excludes all 12 non-fast mutators in fast mode", () => {
    const config = buildStrykerConfig(["src/math.ts"], "fast");
    for (const mutator of NON_FAST_MUTATORS) {
      expect(config.mutator?.excludedMutations).toContain(mutator);
    }
    expect(config.mutator?.excludedMutations).toHaveLength(12);
  });

  it("does not exclude any of the fast-mode-active mutators", () => {
    const config = buildStrykerConfig(["src/math.ts"], "fast");
    for (const mutator of FAST_ACTIVE_MUTATORS) {
      expect(config.mutator?.excludedMutations).not.toContain(mutator);
    }
  });

  it("handles an empty files array without throwing, for either mode", () => {
    expect(() => buildStrykerConfig([], "full")).not.toThrow();
    expect(() => buildStrykerConfig([], "fast")).not.toThrow();
    expect(buildStrykerConfig([], "full").mutate).toEqual([]);
    expect(buildStrykerConfig([], "fast").mutate).toEqual([]);
  });

  it("returns the mutate array matching input files exactly, same order, no dedup or filtering", () => {
    const files = ["src/b.ts", "src/a.ts", "src/a.ts"];
    const config = buildStrykerConfig(files, "fast");
    expect(config.mutate).toEqual(files);
  });
});
