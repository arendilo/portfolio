export type LinkKind =
  | "live-site"
  | "github"
  | "figma"
  | "behance"
  | "spotify"
  | "apple-music"
  | "unreleased"
  | "link";

export type ProjectLink = {
  label: string;
  href?: string;
  kind: LinkKind;
  disabled?: boolean;
};

export type DetailItem = {
  label?: string;
  text: string;
  sub?: { label?: string; text: string }[];
};

export type DetailSection = { heading: string; items: DetailItem[] };

export type Project = {
  id: string;
  name: string;
  emoji?: string;
  category: string;
  badge?: string;
  featured?: boolean;
  image?: string;
  /** Optional CSS object-position for the cover image, e.g. "top center". */
  imagePosition?: string;
  description: string;
  /** Shorter text used on the home page cards (falls back to description). */
  homeBlurb?: string;
  tools: string[];
  details?: DetailSection[];
  links?: ProjectLink[];
  audio?: string;
  lyrics?: string;
};

export type Experience = {
  role: string;
  company: string;
  time: string;
  text: string;
  tags: string[];
};

export type Skill = { icon: string; title: string; category: string };

export type Certificate = {
  id: string;
  name: string;
  issuer: string;
  date: string;
  category: string;
  description: string;
  tools: string[];
  pdf: string;
  thumbnail: string;
};
