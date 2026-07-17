import type { PartialStrykerOptions } from "@stryker-mutator/api/core";

type StrykerMode = "fast" | "full";

const ALL_MUTATORS = [
  "ArithmeticOperator", "ArrayDeclaration", "ArrowFunction", "AssignmentOperator",
  "BlockStatement", "BooleanLiteral", "ConditionalExpression", "EqualityOperator",
  "LogicalOperator", "MethodExpression", "ObjectLiteral", "OptionalChaining",
  "Regex", "StringLiteral", "UnaryOperator", "UpdateOperator",
] as const;

const FAST_MODE_ACTIVE = new Set([
  "ConditionalExpression", "EqualityOperator", "LogicalOperator", "ArithmeticOperator",
]);

export function buildStrykerConfig(files: string[], mode: StrykerMode): PartialStrykerOptions {
  const excludedMutations =
    mode === "fast"
      ? ALL_MUTATORS.filter((m) => !FAST_MODE_ACTIVE.has(m))
      : [];

  return {
    mutate: files,
    mutator: { excludedMutations },
  };
}
