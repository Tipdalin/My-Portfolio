import type { Localized } from "@/types/content";

export type PhotoShape = "portrait" | "square" | "landscape";

export interface GalleryPhoto {
  src: string;
  alt: string;
  caption: Localized;
  /** Small category chip shown on the photo (Achievement, Learning, …). */
  tag: Localized;
  /**
   * Frame proportions. Every frame in the strip is the same HEIGHT and takes
   * its width from this, so the row stays level while the shapes vary. Match
   * it to the photo's own orientation — that is what keeps the crop honest.
   */
  shape: PhotoShape;
}

const TAGS = {
  achievement: { en: "Achievement", ko: "성과", km: "សមិទ្ធផល" },
  learning: { en: "Learning", ko: "학습", km: "ការសិក្សា" },
  sport: { en: "Sport", ko: "스포츠", km: "កីឡា" },
  life: { en: "Life", ko: "일상", km: "ជីវិត" },
} satisfies Record<string, Localized>;

/**
 * Real activity photos (public/gallery/). Each photo keeps a frame matched to
 * its own orientation; add or remove entries freely — the About section scrolls them past
 * in one continuous strip. Order matters: achievements lead, then learning,
 * sport, and life. Shapes are deliberately mixed so the strip has rhythm.
 */
export const gallery: GalleryPhoto[] = [
  {
    src: "/gallery/advanced-award-certificate.jpg",
    shape: "portrait",
    alt: "Tip Dalin holding her training certificate and the 2nd-place Top Team Award board at the 14th Advanced Course closing ceremony",
    caption: {
      en: "Top Team Award — Advanced Course",
      ko: "톱 팀 어워드 — 심화 과정",
      km: "រង្វាន់ក្រុមឆ្នើម — វគ្គកម្រិតខ្ពស់",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/advanced-top-team.jpg",
    shape: "landscape",
    alt: "Tip Dalin's team on stage with their certificates, the InsightHub project sign, and the 2nd-place Top Team Award board",
    caption: {
      en: "Team InsightHub — 2nd place",
      ko: "팀 InsightHub — 2위",
      km: "ក្រុម InsightHub — លេខ ២",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/advanced-award-stage.jpg",
    shape: "portrait",
    alt: "Tip Dalin on the ceremony stage holding the Top Team Award board and her certificate",
    caption: {
      en: "On stage at the closing ceremony",
      ko: "수료식 무대에서",
      km: "នៅលើឆាកក្នុងពិធីបិទ",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/advanced-certificates.jpg",
    shape: "landscape",
    alt: "Eight graduates lined up on stage holding their certificates at the 14th Advanced Training Course closing ceremony",
    caption: {
      en: "Closing ceremony — 14th Advanced Course",
      ko: "수료식 — 제14기 심화 과정",
      km: "ពិធីបិទ — វគ្គកម្រិតខ្ពស់លើកទី ១៤",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/top-team-award.jpg",
    shape: "portrait",
    alt: "Tip Dalin holding the Top Team Award board and certificate at the KSHRD closing ceremony",
    caption: {
      en: "Top Team Award — 3rd place",
      ko: "톱 팀 어워드 — 3위",
      km: "រង្វាន់ក្រុមឆ្នើម — លេខ ៣",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/coding-challenge.jpg",
    shape: "square",
    alt: "Team D congratulations poster for placing Top 3 in the HRD Coding Challenge 2026",
    caption: {
      en: "HRD Coding Challenge 2026 — Top 3",
      ko: "HRD 코딩 챌린지 2026 — 톱 3",
      km: "HRD Coding Challenge ២០២៦ — ៣ ក្រុមឆ្នើម",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/team-certificates.jpg",
    shape: "landscape",
    alt: "My team holding certificates and the Top Team Award on stage",
    caption: {
      en: "Certificates with my team",
      ko: "팀과 함께한 수료증",
      km: "សញ្ញាបត្រជាមួយក្រុមរបស់ខ្ញុំ",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/closing-ceremony.jpg",
    shape: "landscape",
    alt: "Group photo at the closing ceremony of KSHRD's 14th Basic Training Course",
    caption: {
      en: "Closing ceremony — 14th Basic Course",
      ko: "수료식 — 제14기 기본 과정",
      km: "ពិធីបិទ — វគ្គមូលដ្ឋានលើកទី ១៤",
    },
    tag: TAGS.achievement,
  },
  {
    src: "/gallery/classroom.jpg",
    shape: "landscape",
    alt: "Listening to a lecture in class at KSHRD",
    caption: { en: "Focused in class", ko: "수업에 집중", km: "ផ្តោតអារម្មណ៍ក្នុងថ្នាក់" },
    tag: TAGS.learning,
  },
  {
    src: "/gallery/lecture-day.jpg",
    shape: "portrait",
    alt: "Attending a seminar at KSHRD",
    caption: { en: "Seminar day", ko: "세미나 듣는 날", km: "ថ្ងៃសិក្ខាសាលា" },
    tag: TAGS.learning,
  },
  {
    src: "/gallery/ceremony-audience.jpg",
    shape: "landscape",
    alt: "Tip Dalin watching the stage from the audience during the closing ceremony",
    caption: { en: "Taking it all in", ko: "수료식을 지켜보며", km: "កំពុងតាមដានពិធី" },
    tag: TAGS.learning,
  },
  {
    src: "/gallery/sports-day.jpg",
    shape: "portrait",
    alt: "Playing a team game outdoors on KSHRD sports day",
    caption: { en: "KSHRD sports day", ko: "KSHRD 체육대회", km: "ថ្ងៃកីឡា KSHRD" },
    tag: TAGS.sport,
  },
  {
    src: "/gallery/ceremony-selfie.jpg",
    shape: "portrait",
    alt: "Tip Dalin taking a selfie at her table before the closing ceremony starts",
    caption: { en: "Ceremony day selfie", ko: "수료식 날의 셀카", km: "រូបថតខ្លួនឯងថ្ងៃពិធី" },
    tag: TAGS.life,
  },
  {
    src: "/gallery/ceremony-classmates.jpg",
    shape: "landscape",
    alt: "Group selfie with classmates in uniform at the closing ceremony venue",
    caption: {
      en: "Classmates at the ceremony",
      ko: "수료식에서 동기들과",
      km: "ជាមួយមិត្តរួមថ្នាក់ក្នុងពិធី",
    },
    tag: TAGS.life,
  },
  {
    src: "/gallery/celebration-dinner.jpg",
    shape: "landscape",
    alt: "Classmates gathered around a restaurant table for a celebration dinner after the ceremony",
    caption: { en: "Celebration dinner", ko: "축하 저녁 식사", km: "អាហារពេលល្ងាចអបអរសាទរ" },
    tag: TAGS.life,
  },
  {
    src: "/gallery/after-class.jpg",
    shape: "portrait",
    alt: "Hanging out with classmates after class",
    caption: { en: "After-class hangout", ko: "수업 후 모임", km: "ពេលលេងក្រោយថ្នាក់រៀន" },
    tag: TAGS.life,
  },
];
