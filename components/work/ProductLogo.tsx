import type { ProductSlug } from "@/content/types";

type Props = {
  slug: ProductSlug;
  size?: "sm" | "md" | "lg";
  /** "light" renders the variant for dark surfaces. */
  tone?: "dark" | "light";
  className?: string;
};

const TEXT = { sm: "text-[19px]", md: "text-[24px]", lg: "text-[34px]" };
const MARK = { sm: "size-7", md: "size-8", lg: "size-11" };
const IGNIS = { sm: "h-[18px]", md: "h-[22px]", lg: "h-[32px]" };
const WORDMARK = { sm: "h-[24px]", md: "h-[30px]", lg: "h-[44px]" };
const WEAT = { sm: "h-[30px]", md: "h-[38px]", lg: "h-[54px]" };

/** Products whose whole lockup is one SVG from their repository. */
const LOCKUPS: Partial<
  Record<ProductSlug, { name: string; file: string; height: Record<"sm" | "md" | "lg", string> }>
> = {
  ignis: { name: "IGNIS", file: "ignis-wordmark", height: IGNIS },
  alodi: { name: "Alodi", file: "alodi-wordmark", height: WORDMARK },
  diola: { name: "Diola", file: "diola-wordmark", height: WORDMARK },
  weat: { name: "Weat", file: "weat-logo", height: WEAT },
};

/**
 * Each product's own lockup, taken from its repository: the Weatherise mark (favicon.svg) with
 * its sans wordmark, The Lantern's lantern glyph with its Libre Baskerville name, the IGNIS
 * wordmark with its yellow flame, the Alodi and Diola wordmarks, Weat's pot and script, and
 * Unfound's open-arch pin with its lowercase name. Two have no logo in their repository: Lean
 * Inference gets a plain wordmark with stepping-down bars, ArchitectureLab its own heading font
 * beside three linked nodes.
 */
export function ProductLogo({ slug, size = "md", tone = "dark", className = "" }: Props) {
  const ink = tone === "light" ? "text-snow" : "text-[#111111]";
  const lockup = LOCKUPS[slug];
  if (lockup) {
    return (
      // biome-ignore lint/performance/noImgElement: the product's own SVG lockup
      <img
        src={`/work/logos/${lockup.file}${tone === "light" ? "-reverse" : ""}.svg`}
        alt={lockup.name}
        className={`block w-auto ${lockup.height[size]} ${className}`}
      />
    );
  }
  if (slug === "weatherise") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${ink} ${className}`}>
        {/* biome-ignore lint/performance/noImgElement: the product's own SVG mark */}
        <img
          src="/work/logos/weatherise-mark.svg"
          alt=""
          className={`${MARK[size]} rounded-[22%] shadow-subtle`}
        />
        <span
          className={`font-semibold tracking-[-0.015em] ${TEXT[size]}`}
          style={{ fontFamily: "var(--font-geist)" }}
        >
          Weatherise
        </span>
      </span>
    );
  }
  if (slug === "lantern") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${ink} ${className}`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={MARK[size]}
        >
          <path d="M9 3h6M12 3v3M6 9h12l-2 9H8L6 9zM9 18v3h6v-3M10 9v9M14 9v9" />
        </svg>
        <span
          className={`font-bold tracking-[-0.01em] ${TEXT[size]}`}
          style={{ fontFamily: "var(--font-baskerville)" }}
        >
          The Lantern
        </span>
      </span>
    );
  }
  if (slug === "architecturelab") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${ink} ${className}`}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
          className={MARK[size]}
        >
          <path d="M9 6.5h6M6 10v4.5a3 3 0 0 0 3 3h6" />
          <rect x="3" y="3" width="6" height="7" rx="1.2" />
          <rect x="15" y="3" width="6" height="7" rx="1.2" />
          <rect x="15" y="14" width="6" height="7" rx="1.2" />
        </svg>
        <span
          className={`font-bold tracking-[-0.01em] ${TEXT[size]}`}
          style={{ fontFamily: "var(--font-baskerville)" }}
        >
          ArchitectureLab
        </span>
      </span>
    );
  }
  if (slug === "inference") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${ink} ${className}`}>
        <svg viewBox="0 0 24 24" aria-hidden="true" className={MARK[size]}>
          <rect x="3" y="4" width="18" height="4" rx="2" fill="currentColor" opacity="0.25" />
          <rect x="3" y="10" width="12" height="4" rx="2" fill="currentColor" opacity="0.55" />
          <rect x="3" y="16" width="6" height="4" rx="2" fill="#d9292f" />
        </svg>
        <span className={`font-semibold tracking-[-0.02em] ${TEXT[size]}`}>Lean Inference</span>
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2 ${ink} ${className}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true" className={MARK[size]}>
        <path d="M16 60V28a16 16 0 0 1 32 0v32" fill="none" stroke="currentColor" strokeWidth="9" />
        <circle cx="32" cy="28" r="5.5" fill="currentColor" />
      </svg>
      <span
        className={`font-semibold tracking-[-0.03em] ${TEXT[size]}`}
        style={{ fontFamily: "var(--font-geist)" }}
      >
        unfound
      </span>
    </span>
  );
}
