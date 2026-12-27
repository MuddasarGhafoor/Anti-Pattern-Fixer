import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The mark: a pair of code brackets with a check mark between them, code that has been fixed.
 * Colors come from theme tokens, so it adapts to dark mode.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={cn("size-7", className)}>
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" className="fill-card stroke-border" strokeWidth="1.5" />
      <path d="M10.5 10.5 5.25 16l5.25 5.5" strokeWidth="2.4" className="stroke-foreground" />
      <path d="m21.5 10.5 5.25 5.5-5.25 5.5" strokeWidth="2.4" className="stroke-foreground" />
      <path d="m12.7 16.3 2.3 2.4 4.3-5.2" strokeWidth="2.6" className="stroke-primary" />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  /** Show only the mark on small phones (the name stays readable by screen readers). */
  compactOnMobile?: boolean;
};

export function Logo({ className, compactOnMobile = false }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
    >
      <LogoMark />
      <span className={cn("text-[15px] font-semibold tracking-tight", compactOnMobile && "max-sm:sr-only")}>{site.name}</span>
    </Link>
  );
}
