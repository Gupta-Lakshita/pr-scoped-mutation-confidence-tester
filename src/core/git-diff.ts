import { execSync } from "child_process";

export function getChangedFiles(
  baseRef: string,
  headRef: string,
  cwd: string = process.cwd()
): string[] {
  const command = `git diff --name-only --diff-filter=ACMR ${baseRef}...${headRef}`;

  const output = execSync(command, {
    cwd,
    encoding: "utf-8",
  });

  return output
    .split("\n")
    .filter((line) => line.trim().length > 0);
}