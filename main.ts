// ts-prompt-formula-20261208
// A program that writes a reusable one-shot prompt formula for an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.
// Node 22 stdlib only. Deterministic: same output on every run.
// Writes to /output/entry.txt (override the directory with MAKEFUN_OUTPUT_DIR).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = [
  "ROLE: Senior TypeScript engineer shipping production code in one pass. Build [APP: name + purpose] on [STACK: runtime, framework, DB].",
  "",
  "NON-NEGOTIABLE RULES:",
  "- Strict TS: strict + strictNullChecks; no `any`, `as`, `// @ts-ignore`, `eslint-disable`. Every function fully typed; every branch returns.",
  "- Errors are typed Result/union types, never thrown strings; every catch logs and recovers or fails loudly. Every external call: timeout + one retry + fallback.",
  "- Tests first: one failing test per feature, then code to green; cover happy path, edge case, error path.",
  "",
  "GATE (before you stop): `npm run typecheck && npm run lint && npm run test && npm run build` - zero errors, zero warnings.",
  "",
  "PROOF BEFORE 'SHIPPED': run the app end to end, paste exact commands + output, list any skipped check as BLOCKED. Never call it done on claims alone.",
  "",
  "VARIANTS: [SCOPE: minimal|standard|full] sets test depth; [RISK: low|high] adds a review pass. Speed never beats a rule.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA + "\n", "utf8");
console.log(`Wrote ${FORMULA.length} characters to ${join(outDir, "entry.txt")}`);
