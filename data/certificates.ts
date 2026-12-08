import type { Certificate } from "@/types/content";

/**
 * ============================================================
 * Scanned certificates (public/certificates/). The handwritten
 * signatures are pixelated in the stored images — a legible
 * signature on a public page is a forgery template, and these
 * belong to third parties, not to the site's owner. Everything
 * that makes the document checkable (issuer, seal, date,
 * printed name of the signatory) is left intact.
 *
 * Strongest first: the two course completions carry the most
 * weight, then the competition result, then participation.
 * ============================================================
 */
export const certificates: Certificate[] = [
  {
    id: "kshrd-advanced",
    src: "/certificates/kshrd-advanced-course.jpg",
    alt: "KSHRD Certificate of Training for the 14th Generation Advanced Course, awarded to Tip Dalin",
    title: {
      en: "Advanced Course — AI Engineering & DevOps",
      ko: "심화 과정 — AI 엔지니어링 & DevOps",
      km: "វគ្គកម្រិតខ្ពស់ — វិស្វកម្ម AI និង DevOps",
    },
    issuer: {
      en: "Korea Software HRD Center",
      ko: "한국소프트웨어 HRD 센터",
      km: "មជ្ឈមណ្ឌល Korea Software HRD",
    },
    date: { en: "December 2026", ko: "2026년 12월", km: "ធ្នូ ២០២៦" },
    detail: {
      en: "630 hours · 14th Generation",
      ko: "630시간 · 14기",
      km: "៦៣០ ម៉ោង · ជំនាន់ទី ១៤",
    },
  },
  {
    id: "kshrd-basic",
    src: "/certificates/kshrd-basic-course.jpg",
    alt: "KSHRD Certificate of Training for the 14th Basic Course of the Software Experts Training Program, awarded to Tip Dalin",
    title: {
      en: "Basic Course — Software Experts Training",
      ko: "기본 과정 — 소프트웨어 전문가 양성",
      km: "វគ្គមូលដ្ឋាន — បណ្តុះបណ្តាលអ្នកជំនាញ Software",
    },
    issuer: {
      en: "Korea Software HRD Center",
      ko: "한국소프트웨어 HRD 센터",
      km: "មជ្ឈមណ្ឌល Korea Software HRD",
    },
    date: { en: "July 2026", ko: "2026년 7월", km: "កក្កដា ២០២៦" },
    detail: {
      en: "810 hours · 14th Generation",
      ko: "810시간 · 14기",
      km: "៨១០ ម៉ោង · ជំនាន់ទី ១៤",
    },
  },
  {
    id: "coding-challenge-top3",
    src: "/certificates/coding-challenge-top3.jpg",
    alt: "Coding Challenge 2026 Certificate of Excellence recognising a Top 3 Award, presented to Tip Dalin",
    title: {
      en: "Coding Challenge 2026 — Top 3 Award",
      ko: "코딩 챌린지 2026 — 상위 3팀",
      km: "ការប្រកួតសរសេរកូដ ២០២៦ — ក្រុម ៣ ដំបូង",
    },
    issuer: {
      en: "KSHRD · Webcash Group · KSGA",
      ko: "KSHRD · 웹캐시 그룹 · KSGA",
      km: "KSHRD · Webcash Group · KSGA",
    },
    date: { en: "April 2026", ko: "2026년 4월", km: "មេសា ២០២៦" },
    detail: {
      en: "36-hour build · HRD Community Platform",
      ko: "36시간 개발 · HRD 커뮤니티 플랫폼",
      km: "សាងសង់ ៣៦ ម៉ោង · HRD Community Platform",
    },
  },
  {
    id: "coding-challenge-participation",
    src: "/certificates/coding-challenge-participation.jpg",
    alt: "Coding Challenge 2026 Certificate of Participation presented to Tip Dalin",
    title: {
      en: "Coding Challenge 2026 — Participation",
      ko: "코딩 챌린지 2026 — 참가",
      km: "ការប្រកួតសរសេរកូដ ២០២៦ — ការចូលរួម",
    },
    issuer: {
      en: "KSHRD · Webcash Group · KSGA",
      ko: "KSHRD · 웹캐시 그룹 · KSGA",
      km: "KSHRD · Webcash Group · KSGA",
    },
    date: { en: "April 2026", ko: "2026년 4월", km: "មេសា ២០២៦" },
    detail: {
      en: "Full-stack platform in 36 hours",
      ko: "36시간 만에 풀스택 플랫폼 구축",
      km: "វេទិកា full-stack ក្នុង ៣៦ ម៉ោង",
    },
  },
];
