/**
 * Schema gate for all page content. Every fact shown on the page lives in content/ as typed data;
 * components only arrange it. Nothing here may be invented: figures carry a source id, and
 * anything not yet known is an explicit placeholder that the UI labels as such.
 */

export type SourceId =
  | "nra-2026-07"
  | "ahla-2026-03"
  | "siemens-2024"
  | "ibm-2026"
  | "ipos-2025"
  | "r365-2026"
  | "cisco-2024"
  | "gartner-agentic-2025-06"
  | "stanford-ai-index-2025"
  | "gartner-agentic-2026-02"
  | "gartner-cio-2026-10"
  | "vn-pdp-law-2025"
  | "openai-enterprise"
  | "n8n-hosting"
  | "copilot-studio"
  | "litellm-routing";

export type Source = {
  id: SourceId;
  publisher: string;
  /** Publication date as the publisher states it. */
  date: string;
  title: string;
  url: string;
  /** When the team last checked the figure against the page. */
  accessed: string;
};

export type Stat = {
  value: string;
  label: string;
  source: SourceId;
};

export type ProjectId =
  | "weatherise"
  | "viettel-ai-race"
  | "lantern"
  | "architecturelab"
  | "ignis"
  | "regional-codex";

export type Project = {
  id: ProjectId;
  title: string;
  event: string;
  /** Month the team built it, e.g. "Jun 2026". */
  period: string;
  /** What actually happened at the event; omitted when there is no result to report. */
  result?: string;
  oneLine: string;
  stack: string[];
  /** Public link, only when one exists. */
  href?: string;
  /** Basename of the rendered loop in public/motion/ (without theme suffix or extension). */
  motion: `project-${ProjectId}`;
  /** Screen tours fill the frame with a greyscale screenshot, so one render serves both themes. */
  screenTour?: true;
  upcoming?: boolean;
};

export type Organizer = {
  id: string;
  name: string;
  /** Path to a normalized monochrome SVG in /brand/logos, when a public one exists. */
  logo?: string;
  /** SVG viewBox or PNG pixel size, so marks scale by height without layout shift. */
  viewBox?: string;
  /** True for marks whose identity requires their official colors (e.g. Google). */
  fullColor?: boolean;
};

export type TeamMember = {
  name: string;
  github: string;
  /** Role in each language, e.g. { en: "AI Engineer", vi: "Kỹ sư AI" }. */
  role: { en: string; vi: string };
  /** Photo in /team: colour portrait on the shared studio backdrop. */
  photo: string;
  /** Contact links; a missing one renders as "coming soon". */
  links: { linkedin?: string; email?: string; portfolio?: string };
  /** Work experience, newest first; founders without any show "to be updated". */
  experience?: Experience[];
  /** Longer profile for the team page; founders without one show "to be updated". */
  profile?: Record<"en" | "vi", FounderProfile>;
};

export type Experience = {
  company: string;
  /** Company logo in /team/companies. */
  logo: string;
  role: { en: string; vi: string };
  period: { en: string; vi: string };
};

export type FounderProfile = {
  about: string;
  strengths: string[];
  /** Recognition as headline counts, then the organizations whose stages and programmes gave it. */
  recognition: {
    figures: { value: string; label: string }[];
    /** Organizer names; those with a logo in `organizers` render as their mark. */
    by: string[];
  };
};

/**
 * A quote credited to a role, never a name; the UI shows it as "Anonymous" with an
 * illustration. `draft` stays true until the person in that role approves the wording.
 */
export type Quote = {
  draft: boolean;
  quote: string;
  /** Who would say it, e.g. "Mentor · Vietnam AI Open Hackathon". */
  role: string;
  /** Filled only once the person approves the wording. */
  name?: string;
};

export type ProductSlug =
  | "lantern"
  | "weatherise"
  | "alodi"
  | "diola"
  | "weat"
  | "ignis"
  | "unfound"
  | "inference"
  | "architecturelab";

/** The industry group a product is shown under. */
export type ProductGroup = "fnb" | "retail" | "operations" | "trust" | "infrastructure";

/** A plain-language number: what it means for the people using the product. */
export type ProductMetric = {
  value: string;
  label: string;
  /** True for team estimates; the UI marks them "est.". */
  estimate?: boolean;
};

/** Language-independent facts about a product. */
export type ProductBase = {
  slug: ProductSlug;
  name: string;
  group: ProductGroup;
  event: string;
  /** Left out when the event's name already says who ran it. */
  organizers?: string;
  period: string;
  demo: string;
  /** "site" when `demo` opens the product's website rather than a demo anyone can use. */
  demoKind?: "site";
  /** Left out when the repository is private. */
  github?: string;
  /** Without an mp4 the product shows its poster as a still. */
  video: { webm?: string; mp4?: string; poster: string; background: string };
  /** Open-licence context photo from public/images (see CREDITS.md there). */
  photo: string;
  /** The product's own brand colour, used only as a soft glow behind its film. */
  accent: string;
  screens: string[];
  stack: string[];
};

/** Everything about a product that is written in a language. */
export type ProductText = {
  category: string;
  /** Replaces the shared event line when it contains words to translate, not just a name. */
  event?: string;
  /** Who the product is for, in a few words. */
  audience: string;
  /** The business problem it optimizes, in one line. */
  solves: string;
  tagline: string;
  oneLine: string;
  result?: string;
  team?: string;
  problem: string;
  solution: string;
  /**
   * The three outputs a product can report: people who tested it, the money it is expected
   * to save, and its core result. Tester counts and savings are team-reported pilot figures;
   * savings are estimates and marked as such. Left out when nothing was measured.
   */
  outputs?: { testers: ProductMetric; saving: ProductMetric; core: ProductMetric };
  split: { model: string; code: string; human: string };
  process: { title: string; detail: string }[];
  outcomes: string[];
  /** What is real and what is simulated. Replaces the "measured at the event" note. */
  standing?: string;
  /** Captions for ProductBase.screens, in the same order. */
  captions: string[];
  photoAlt: string;
  /** Two quotes from pilot testers (drafts until each person approves). */
  testimonials?: [Quote, Quote];
};

export type Product = ProductBase & ProductText;
