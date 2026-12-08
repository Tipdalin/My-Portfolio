import type { Achievement } from "@/types/content";

/**
 * ============================================================
 * Awards and recognition, straight from the resume. These were
 * previously only visible as alt text on gallery photos, which
 * means neither a reader skimming the page nor a recruiter
 * searching it would ever have found them.
 * ============================================================
 */
export const achievements: Achievement[] = [
  {
    id: "advanced-top-team",
    year: "2026",
    rank: 2,
    title: {
      en: "Top Team Award — 2nd Place",
      ko: "최우수 팀상 — 2위",
      km: "ពានរង្វាន់ក្រុមឆ្នើម — លេខ ២",
    },
    org: {
      en: "KSHRD Advanced Course",
      ko: "KSHRD 심화 과정",
      km: "វគ្គសិក្សាកម្រិតខ្ពស់ KSHRD",
    },
  },
  {
    id: "basic-top-team",
    year: "2026",
    rank: 3,
    title: {
      en: "Top Team Award — 3rd Place",
      ko: "최우수 팀상 — 3위",
      km: "ពានរង្វាន់ក្រុមឆ្នើម — លេខ ៣",
    },
    org: {
      en: "KSHRD Basic Course",
      ko: "KSHRD 기본 과정",
      km: "វគ្គសិក្សាមូលដ្ឋាន KSHRD",
    },
  },
  {
    id: "hrd-coding-challenge",
    year: "2026",
    rank: 3,
    title: {
      en: "Top 3 Team",
      ko: "상위 3개 팀",
      km: "ក្រុមជាប់ចំណាត់ថ្នាក់ ៣ ដំបូង",
    },
    org: {
      en: "Coding Challenge · HRD Community Platform in 36 hours",
      ko: "코딩 챌린지 · HRD 커뮤니티 플랫폼, 36시간 개발",
      km: "ការប្រកួតសរសេរកូដ · HRD Community Platform ក្នុង ៣៦ ម៉ោង",
    },
  },
  {
    id: "robocon-volunteer",
    year: "2024",
    title: {
      en: "Volunteer Organizer",
      ko: "자원봉사 운영진",
      km: "អ្នកស្ម័គ្រចិត្តរៀបចំកម្មវិធី",
    },
    org: {
      en: "ROBOCON Cambodia",
      ko: "ROBOCON 캄보디아",
      km: "ROBOCON កម្ពុជា",
    },
  },
];
