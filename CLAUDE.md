# PR-Scoped Mutation Confidence Tester

## What this project is
A CLI pipeline (NOT a web app) that scopes Stryker.js mutation testing to only
the files changed in a PR, then posts a confidence score as a PR comment.

## Architecture: 8-stage pipeline
1. git-diff       → parse changed file paths
2. file-filter    → keep only relevant .ts source files
3. stryker-config → write scoped Stryker config (fast mode: boundary + logical operators only)
4. stryker-runner → execute Stryker, get raw output
5. score-parser   → parse JSON report into per-file scores
6. report-formatter → format scores into Markdown
7. pr-comment     → post Markdown to PR via GitHub API
8. index.ts       → orchestrator entry point

## Folder structure
src/core/       — pipeline stages 1-6
src/github/     — stages 7
src/index.ts    — stage 8
test/           — one test file per core module

## Stack
TypeScript, Node.js, Vitest (tests), Stryker.js, @actions/core, @actions/github

## Learning rule (IMPORTANT)
User is learning. Do NOT write entire modules unprompted.
Write one function at a time and explain what it does.
Never skip explaining a concept to save time.