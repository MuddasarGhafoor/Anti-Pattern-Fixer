import { outerRange } from "@/lib/detector/edits";
import type { CallbackPlan } from "@/lib/detector/memo";
import type { FunctionComponent } from "@/lib/detector/state";
import type { TextEdit } from "@/lib/detector/types";

/** Edits that wrap a component in memo(). `memo` is how the file calls it. */
export function memoEdits(code: string, component: FunctionComponent, memo: string): TextEdit[] {
  const { path, name } = component;
  const node = path.node;
  if (!path.isFunctionDeclaration()) {
    const range = outerRange(code, node);
    return [
      { from: range.from, to: range.from, insert: `${memo}(`, shared: true },
      { from: range.to, to: range.to, insert: ")", shared: true },
    ];
  }
  const isDefault = path.parentPath.isExportDefaultDeclaration();
  return [
    { from: isDefault ? path.parentPath.node.start! : node.start!, to: node.start!, insert: `const ${name} = ${memo}(`, shared: true },
    { from: node.end!, to: node.end!, insert: isDefault ? `);\n\nexport default ${name};` : ");", shared: true },
  ];
}

/** Edits that wrap each planned function in useCallback(). */
export function callbackEdits(code: string, plan: CallbackPlan, useCallback: string): TextEdit[] {
  return plan.wrap.flatMap(({ binding, fn, deps }) => {
    const { node } = fn;
    const end = `, [${deps.join(", ")}])`;
    if (!fn.isFunctionDeclaration()) {
      const range = outerRange(code, node);
      return [
        { from: range.from, to: range.from, insert: `${useCallback}(`, shared: true as const },
        { from: range.to, to: range.to, insert: end, shared: true as const },
      ];
    }
    const params = code.indexOf("(", fn.node.id!.end!);
    return [
      { from: node.start!, to: params, insert: `const ${binding.identifier.name} = ${useCallback}(${node.async ? "async " : ""}`, shared: true as const },
      { from: node.body.start!, to: node.body.start!, insert: "=> ", shared: true as const },
      { from: node.end!, to: node.end!, insert: `${end};`, shared: true as const },
    ];
  });
}
