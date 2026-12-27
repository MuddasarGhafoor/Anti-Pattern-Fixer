import * as t from "@babel/types";
import { memberChain, unwrap } from "@/lib/detector/ast";

export function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Code without plain string literals and comments, so names inside them don't count as taken. */
function codeWithoutStrings(code: string) {
  return code.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, " ");
}

/** A name that isn't used anywhere in the code yet, starting from `base`. */
export function uniqueName(base: string, code: string, taken: Iterable<string> = []) {
  const used = new Set(taken);
  const plain = codeWithoutStrings(code);
  const free = (name: string) => !used.has(name) && !new RegExp(`(^|[^\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])`).test(plain);
  if (free(base)) return base;
  for (let n = 2; ; n++) {
    if (free(`${base}${n}`)) return `${base}${n}`;
  }
}

/** Whether the code has TypeScript syntax (pasted JavaScript is read by the TypeScript parser too). */
export function hasTypes(ast: t.File): boolean {
  let found = false;
  t.traverseFast(ast, (node) => {
    if (node.type.startsWith("TS")) found = true;
  });
  return found;
}

/** An expression that reads the same however often it's written: a name, a member chain or a literal. */
export function isSimple(node: t.Node): boolean {
  const value = unwrap(node);
  return memberChain(value) !== null || (t.isLiteral(value) && !t.isTemplateLiteral(value));
}
