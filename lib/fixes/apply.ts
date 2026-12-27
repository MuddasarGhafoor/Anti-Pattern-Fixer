import { analyze, type AnalyzeOptions } from "@/lib/detector/analyze";
import { applyEdits } from "@/lib/detector/edits";
import { parseCode } from "@/lib/detector/parse";
import type { Finding, TextEdit } from "@/lib/detector/types";
import { removeLeftoverImports } from "@/lib/fixes/shared/cleanup";
import { editsOverlap } from "@/lib/fixes/shared/edits";

/** Applies one finding's fix. */
export function applyFix(code: string, finding: Finding, fileName?: string): string {
  return removeLeftoverImports(code, applyEdits(code, finding.fix.edits), fileName);
}

/** Rounds of "Fix all" before it stops (each round fixes at least one finding). */
const MAX_ROUNDS = 60;

const sameEdit = (a: TextEdit, b: TextEdit) => a.from === b.from && a.to === b.to && a.insert === b.insert;

/**
 * Applies every automatic fix in rounds: each round applies the fixes that don't overlap, then
 * the code is analyzed again (a fix can remove other findings, or make a further one possible).
 */
export function fixAll(code: string, options: AnalyzeOptions = {}): { code: string; applied: number } {
  let current = code;
  let applied = 0;

  for (let round = 0; round < MAX_ROUNDS; round++) {
    const result = analyze(current, options);
    if (!result.ok) break;

    const chosen: TextEdit[] = [];
    let count = 0;
    for (const { fix } of result.findings) {
      // An edit another fix already makes (the same import) isn't a conflict.
      const edits = fix.edits.filter((edit) => !(edit.shared && chosen.some((taken) => taken.shared && sameEdit(edit, taken))));
      if (edits.some((edit) => chosen.some((taken) => editsOverlap(edit, taken)))) continue;
      chosen.push(...edits);
      count++;
    }
    if (count === 0) break;

    const next = removeLeftoverImports(current, applyEdits(current, chosen), options.fileName);
    // Never keep a round that breaks the code (or adds syntax problems).
    if (next === current || !parsesAsWell(current, next, options.fileName)) break;
    current = next;
    applied += count;
  }

  return { code: current, applied };
}

function parsesAsWell(before: string, after: string, fileName?: string) {
  const old = parseCode(before, fileName);
  const next = parseCode(after, fileName);
  if (!next.ok) return false;
  return !old.ok || next.warnings.length <= old.warnings.length;
}
