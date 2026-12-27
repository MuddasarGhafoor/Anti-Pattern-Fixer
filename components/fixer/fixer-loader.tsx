"use client";

import dynamic from "next/dynamic";
import { WorkspaceSkeleton } from "@/components/fixer/workspace-skeleton";

// The workspace runs only in the browser: the code editor and Babel are large, and the code
// and settings are restored from localStorage.
const FixerWorkspace = dynamic(
  () => import("@/components/fixer/fixer-workspace").then((module) => module.FixerWorkspace),
  { ssr: false, loading: () => <WorkspaceSkeleton /> },
);

export function FixerLoader() {
  return <FixerWorkspace />;
}
