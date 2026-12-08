import type { Project } from "@/types/content";

/**
 * ============================================================
 * Real projects, both built in teams during the KSHRD courses.
 * Each carries the role this person actually held, because an
 * unattributed team project invites a reader to guess, and they
 * usually guess low.
 *
 * `github` / `demo` are null until real links exist, so the UI
 * shows an honest "links coming soon" state instead of a 404.
 * These are the single most valuable thing still missing from
 * this site: the code is the evidence. Images live in
 * /public/projects/ (roughly 16:10 works best on the cards).
 * ============================================================
 */
export const projects: Project[] = [
  {
    // REAL PROJECT — update tech list and add links when ready.
    id: "apilens",
    title: "APILens",
    description: {
      en: "A centralized API change-management platform that tracks versions, detects breaking changes, and uses AI to explain API differences in plain language.",
      ko: "API 버전을 추적하고 호환성을 깨뜨리는 변경을 감지하며, AI로 API 차이를 쉽게 설명해 주는 중앙화된 API 변경 관리 플랫폼입니다.",
      km: "វេទិកាគ្រប់គ្រងការផ្លាស់ប្តូរ API ជាកណ្តាល ដែលតាមដានកំណែ រកឃើញការផ្លាស់ប្តូរដែលបំបែកភាពត្រូវគ្នា និងប្រើ AI ដើម្បីពន្យល់ភាពខុសគ្នារវាង API ជាភាសាងាយយល់។",
    },
    details: {
      en: "Teams can upload API definitions, manage multiple versions, and compare them side by side with changes classified as breaking or non-breaking — insight that Swagger docs and Git diffs alone don't give. Spring AI turns raw diffs into plain-language summaries, and role-based workflows (owner, reviewer, contributor) keep changes reviewed and communicated across the team.",
      ko: "API 정의를 업로드하고 여러 버전을 관리하며, 변경 사항을 호환/비호환으로 분류해 나란히 비교할 수 있습니다 — Swagger 문서나 Git diff만으로는 알 수 없는 인사이트입니다. Spring AI가 원시 diff를 이해하기 쉬운 요약으로 바꿔 주고, 역할 기반 워크플로(소유자, 리뷰어, 기여자)로 팀 전체의 변경 검토와 공유를 지원합니다.",
      km: "ក្រុមការងារអាចបញ្ចូលឯកសារកំណត់ API គ្រប់គ្រងកំណែច្រើន និងប្រៀបធៀបពួកវាចំហៀងគ្នា ដោយចាត់ថ្នាក់ការផ្លាស់ប្តូរជា breaking ឬ non-breaking — ជាការយល់ដឹងដែលឯកសារ Swagger និង Git diff តែម្នាក់ឯងមិនអាចផ្តល់បាន។ Spring AI បំប្លែង diff ដើមទៅជាសេចក្តីសង្ខេបជាភាសាងាយយល់ ហើយលំហូរការងារតាមតួនាទី (ម្ចាស់ អ្នកពិនិត្យ អ្នករួមចំណែក) ជួយធានាថាការផ្លាស់ប្តូរត្រូវបានពិនិត្យ និងប្រាស្រ័យទាក់ទងគ្នាទូទាំងក្រុម។",
    },
    image: "/projects/apilens.png",
    imageAlt:
      "APILens landing page showing an API version comparison with breaking changes highlighted",
    role: {
      en: "UX/UI design & frontend",
      ko: "UX/UI 디자인 & 프런트엔드",
      km: "ការរចនា UX/UI និង frontend",
    },
    tech: ["Next.js", "Spring Boot", "Spring AI", "PostgreSQL", "REST APIs"],
    category: "fullstack",
    github: null, // PLACEHOLDER — add your repo URL
    demo: null, // PLACEHOLDER — add your live demo URL
    featured: true,
  },
  {
    // REAL PROJECT — update tech list and add links when ready.
    id: "insighthub",
    title: "InsightHub",
    description: {
      en: "An AI-powered learning platform (web + mobile) that unites course materials, AI study tools, and classroom management — with a bilingual English/Khmer AI tutor.",
      ko: "강의 자료, AI 학습 도구, 교실 관리를 하나로 모은 AI 기반 학습 플랫폼(웹 + 모바일)으로, 영어/크메르어 이중 언어 AI 튜터를 제공합니다.",
      km: "វេទិកាសិក្សាដំណើរការដោយ AI (គេហទំព័រ + ទូរសព្ទ) ដែលបញ្ចូលគ្នារវាងសម្ភារៈសិក្សា ឧបករណ៍សិក្សា AI និងការគ្រប់គ្រងថ្នាក់រៀន — ជាមួយគ្រូបង្រៀន AI ពីរភាសា អង់គ្លេស/ខ្មែរ។",
    },
    details: {
      en: "Students organize materials, generate summaries and flashcards, take auto-graded quizzes, and ask an AI tutor questions about their own materials in English or Khmer. Instructors manage classrooms and courses and share resources; administrators handle accounts, roles, and classroom operations — three roles, one platform.",
      ko: "학생은 학습 자료를 정리하고 요약과 플래시카드를 생성하며, 자동 채점 퀴즈를 풀고 자신의 자료에 대해 영어나 크메르어로 AI 튜터에게 질문할 수 있습니다. 강사는 교실과 강의를 관리하고 자료를 공유하며, 관리자는 계정, 역할, 교실 운영을 담당합니다 — 세 가지 역할, 하나의 플랫폼입니다.",
      km: "សិស្សអាចរៀបចំសម្ភារៈសិក្សា បង្កើតសេចក្តីសង្ខេប និង flashcard ធ្វើតេស្តដែលឱ្យពិន្ទុស្វ័យប្រវត្តិ និងសួរគ្រូបង្រៀន AI អំពីសម្ភារៈរបស់ខ្លួនជាភាសាអង់គ្លេស ឬខ្មែរ។ គ្រូបង្រៀនគ្រប់គ្រងថ្នាក់រៀន និងមុខវិជ្ជា ព្រមទាំងចែករំលែកធនធាន។ រីឯអ្នកគ្រប់គ្រងវិញ ទទួលបន្ទុកគណនី តួនាទី និងប្រតិបត្តិការថ្នាក់រៀន — បីតួនាទី មួយវេទិកា។",
    },
    image: "/projects/insighthub.png",
    imageAlt:
      "InsightHub landing page with the instructor dashboard beneath a large InsightHub headline",
    role: {
      en: "UX/UI, frontend & deployment",
      ko: "UX/UI, 프런트엔드 & 배포",
      km: "UX/UI, frontend និងការដាក់ឱ្យប្រើប្រាស់",
    },
    tech: ["Next.js", "Spring Boot", "LLM APIs", "REST APIs"],
    category: "fullstack",
    github: null, // PLACEHOLDER — add your repo URL
    demo: null, // PLACEHOLDER — add your live demo URL
    featured: true,
  },
];
