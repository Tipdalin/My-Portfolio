/** Supported portfolio languages. */
export type Locale = "en" | "ko" | "km";

/** A string available in every supported language. */
export type Localized = Record<Locale, string>;

export type SocialIcon = "github" | "linkedin" | "mail" | "telegram" | "facebook" | "instagram";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
}

export interface Personal {
  name: string;
  nameKo: string;
  title: Localized;
  tagline: Localized;
  heroDescription: Localized;
  aboutIntro: Localized[];
  philosophy: Localized;
  interests: Localized[];
  location: Localized;
  email: string;
  resumeUrl: string;
  /** Filename the resume is saved as when downloaded. */
  resumeFileName: string;
  socials: SocialLink[];
}

export type SkillCategoryId = "frontend" | "backend" | "databases" | "devops" | "ai";

export interface SkillCategory {
  id: SkillCategoryId;
  title: Localized;
  description: Localized;
  skills: string[];
}

export type ProjectCategory = "fullstack" | "frontend" | "devops" | "ai";

export interface Project {
  id: string;
  title: string;
  description: Localized;
  details: Localized;
  image: string;
  imageAlt: string;
  tech: string[];
  category: ProjectCategory;
  /** Set to a real URL when available; null renders an honest "coming soon" state. */
  github: string | null;
  demo: string | null;
  featured?: boolean;
}

export type TimelineKind = "education" | "work" | "milestone";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  period: Localized;
  title: Localized;
  org: Localized;
  description: Localized;
  tech?: string[];
}

export interface JourneyCard {
  id: string;
  icon: "sprout" | "compass" | "telescope" | "target";
  title: Localized;
  items: Localized[];
}
