
/** The two course assignments, each with its own site and repository. The same list is on both sites (the header links to the other one, the guide shows both). */
export const assignments = [
  {
    label: "Assignment 3",
    name: "Anti-Pattern Detector",
    tool: "detector",
    text: "Paste code or upload a file, and the tool shows every anti-pattern in it: where it is and why it's a problem.",
    url: "https://anti-pattern-detector.vercel.app",
    repoUrl: "https://github.com/MuddasarGhafoor/Anti-Pattern-Detector",
  },
  {
    label: "Assignment 4",
    name: "Anti-Pattern Fixer",
    tool: "fixer",
    text: "The same detection, and an automatic fix for each of the 20 anti-patterns, one at a time or all at once, with a comparison of the code before and after.",
    url: "https://anti-pattern-fixer.vercel.app",
    repoUrl: "https://github.com/MuddasarGhafoor/Anti-Pattern-Fixer",
  },
] as const;

/** Names and wording used across the site. Change them here. */
export const site = {
  name: "Anti-Pattern Fixer",
  /** Home page title and the default title of link previews. */
  title: "Anti-Pattern Fixer: Fix Anti-Patterns in JavaScript and React Code",
  description:
    "Paste or upload JavaScript and React code, and fix 20 anti-patterns from research papers automatically, one at a time or all at once.",
  /** Alt text of the link-preview image (public/preview.png). */
  previewAlt: "Anti-Pattern Fixer: fix 20 anti-patterns in JavaScript and React code automatically",
  course: "Software Re-engineering",
  university: "COMSATS University Islamabad, Lahore Campus",
  /** The assignment this site was made for. */
  assignment: "Assignment 4",
  /** The live site on Vercel (also the fallback address in lib/site-url.ts). */
  url: assignments[1].url,
  /** The source code, linked from the GitHub icon in the header and from the guide. */
  repoUrl: assignments[1].repoUrl,
};

/** The other assignment's site, linked from the header. */
export const otherSite = assignments[0];

/** A file or folder in the repository's main branch on GitHub. */
export function repoLink(path: string, kind: "file" | "folder" = "file") {
  return `${site.repoUrl}/${kind === "file" ? "blob" : "tree"}/main/${path}`;
}
