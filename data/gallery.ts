import type { Localized } from "@/types/content";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: Localized;
  /** Small category chip shown on the photo (Achievement, Learning, …). */
  tag: Localized;
  /** Resting tilt of the polaroid frame, in degrees. */
  rotate: number;
}

const TAGS = {
  achievement: { en: "Achievement", ko: "성과" },
  learning: { en: "Learning", ko: "학습" },
  sport: { en: "Sport", ko: "스포츠" },
  life: { en: "Life", ko: "일상" },
} satisfies Record<string, Localized>;

/**
 * Real activity photos (public/gallery/). Photos are cropped to 3:4 on the
 * cards; add or remove entries freely — the About section lays them out
 * automatically.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: "/gallery/top-team-award.jpg",
    alt: "Tip Dalin holding the Top Team Award board and certificate at the KSHRD closing ceremony",
    caption: { en: "Top Team Award — 3rd place", ko: "톱 팀 어워드 — 3위" },
    tag: TAGS.achievement,
    rotate: -3,
  },
  {
    src: "/gallery/coding-challenge.jpg",
    alt: "Team D congratulations poster for placing Top 3 in the HRD Coding Challenge 2026",
    caption: { en: "HRD Coding Challenge 2026 — Top 3", ko: "HRD 코딩 챌린지 2026 — 톱 3" },
    tag: TAGS.achievement,
    rotate: 2,
  },
  {
    src: "/gallery/team-certificates.jpg",
    alt: "My team holding certificates and the Top Team Award on stage",
    caption: { en: "Certificates with my team", ko: "팀과 함께한 수료증" },
    tag: TAGS.achievement,
    rotate: -2,
  },
  {
    src: "/gallery/closing-ceremony.jpg",
    alt: "Group photo at the closing ceremony of KSHRD's 14th Basic Training Course",
    caption: { en: "Closing ceremony — 14th Basic Course", ko: "수료식 — 제14기 기본 과정" },
    tag: TAGS.achievement,
    rotate: 3,
  },
  {
    src: "/gallery/classroom.jpg",
    alt: "Listening to a lecture in class at KSHRD",
    caption: { en: "Focused in class", ko: "수업에 집중" },
    tag: TAGS.learning,
    rotate: 2,
  },
  {
    src: "/gallery/lecture-day.jpg",
    alt: "Attending a seminar at KSHRD",
    caption: { en: "Seminar day", ko: "세미나 듣는 날" },
    tag: TAGS.learning,
    rotate: -2,
  },
  {
    src: "/gallery/sports-day.jpg",
    alt: "Playing a team game outdoors on KSHRD sports day",
    caption: { en: "KSHRD sports day", ko: "KSHRD 체육대회" },
    tag: TAGS.sport,
    rotate: 3,
  },
  {
    src: "/gallery/after-class.jpg",
    alt: "Hanging out with classmates after class",
    caption: { en: "After-class hangout", ko: "수업 후 모임" },
    tag: TAGS.life,
    rotate: -3,
  },
];
