import { describe, it, expect } from "vitest";
import { getChangedFiles } from "../src/core/git-diff";
import path from "path";

const DEMO_REPO = path.resolve("../mutation-demo");
const DIFF_BASE = "diff-base";
const DIFF_HEAD = "diff-head";
const BEFORE_DELETE = "before-delete";
const AFTER_DELETE = "after-delete";

describe("getChangedFiles", () => {
  it("returns the files changed between two real commits", () => {
    const files = getChangedFiles(DIFF_BASE, DIFF_HEAD, DEMO_REPO);
    expect(files).toContain("src/math.ts");
    expect(files).toContain("src/validation.ts");
    expect(files).toHaveLength(2);
  });

  it("returns an empty array when comparing a commit to itself", () => {
    const files = getChangedFiles(DIFF_HEAD, DIFF_HEAD, DEMO_REPO);
    expect(files).toEqual([]);
  });

  it("returns no empty strings", () => {
    const files = getChangedFiles(DIFF_BASE, DIFF_HEAD, DEMO_REPO);
    expect(files.every((f) => f.trim().length > 0)).toBe(true);
  });

  it("throws when the git ref does not exist", () => {
    expect(() =>
      getChangedFiles("nonexistent-ref", "HEAD", DEMO_REPO)
    ).toThrow();
  });

  it("excludes deleted files from the returned paths", () => {
    const result = getChangedFiles(BEFORE_DELETE, AFTER_DELETE, DEMO_REPO);
    expect(result).not.toContain("src/temp-file.ts");
    expect(result).toContain("src/math.ts");
  });
});