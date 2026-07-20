import { Stryker } from "@stryker-mutator/core";
import type { PartialStrykerOptions, MutantResult } from "@stryker-mutator/api/core";

export async function runMutationTest(config: PartialStrykerOptions): Promise<MutantResult[]> {
  const stryker = new Stryker(config);
  return stryker.runMutationTest();
}
