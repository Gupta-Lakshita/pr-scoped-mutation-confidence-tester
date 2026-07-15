import { describe, it, expect } from "vitest";
import { filterSourceFiles } from "../src/core/file-filter";

const REAL_SOURCE_FILES = [
  "src/math.ts",
  "src/validation.ts",
  "src/core/git-diff.ts",
  "src/core/file-filter.ts",
  "src/core/stryker-config.ts",
  "src/core/stryker-runner.ts",
  "src/core/score-parser.ts",
  "src/core/report-formatter.ts",
  "src/github/pr-comment.ts",
  "src/index.ts",
];

const REAL_TEST_FILES = [
  "test/math.test.ts",
  "test/validation.test.ts",
  "test/git-diff.test.ts",
  "test/file-filter.test.ts",
  "test/core/stryker-config.spec.ts",
  "test/core/score-parser.spec.ts",
  "src/core/report-formatter.test.ts",
  "tests/integration/pr-comment.test.ts",
  "src/github/pr-comment.spec.ts",
];

describe("filterSourceFiles", () => {
  it("keeps all real source files", () => {
    expect(filterSourceFiles(REAL_SOURCE_FILES)).toEqual(REAL_SOURCE_FILES);
  });

  it("excludes all real test files", () => {
    expect(filterSourceFiles(REAL_TEST_FILES)).toEqual([]);
  });

  it("excludes files inside node_modules", () => {
    expect(filterSourceFiles(["node_modules/some-lib/index.ts"])).toEqual([]);
  });

  it("excludes files inside dist", () => {
    expect(filterSourceFiles(["dist/compiled.ts"])).toEqual([]);
  });

  it("keeps latest-report.ts (substring 'test' is not a path segment)", () => {
    expect(filterSourceFiles(["latest-report.ts"])).toEqual([
      "latest-report.ts",
    ]);
  });

  it("excludes config files like vitest.config.ts and stryker.conf.ts", () => {
    expect(
      filterSourceFiles(["vitest.config.ts", "stryker.conf.ts"])
    ).toEqual([]);
  });

  it("excludes .d.ts declaration files", () => {
    expect(filterSourceFiles(["types.d.ts"])).toEqual([]);
  });

  it("returns an empty array for empty input", () => {
    expect(filterSourceFiles([])).toEqual([]);
  });
});
