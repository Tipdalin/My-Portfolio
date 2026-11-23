import type { SkillCategory } from "@/types/content";

/**
 * Editable example skills — technologies I work with or am actively learning.
 * These are not claims of expertise levels; no made-up percentages here.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: { en: "Frontend", ko: "프런트엔드" },
    description: {
      en: "Building responsive, accessible interfaces.",
      ko: "반응형의 접근성 높은 인터페이스를 만듭니다.",
    },
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: { en: "Backend", ko: "백엔드" },
    description: {
      en: "Designing APIs and server-side logic.",
      ko: "API와 서버 사이드 로직을 설계합니다.",
    },
    skills: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    id: "databases",
    title: { en: "Databases", ko: "데이터베이스" },
    description: {
      en: "Modeling and querying relational data.",
      ko: "관계형 데이터를 모델링하고 쿼리합니다.",
    },
    skills: ["PostgreSQL", "MySQL"],
  },
  {
    id: "devops",
    title: { en: "DevOps & Tools", ko: "DevOps & 도구" },
    description: {
      en: "Automating builds, deploys, and operations.",
      ko: "빌드, 배포, 운영을 자동화합니다.",
    },
    skills: ["Git", "GitHub", "Docker", "Kubernetes", "Jenkins", "Helm", "Argo CD"],
  },
  {
    id: "ai",
    title: { en: "AI Engineering", ko: "AI 엔지니어링" },
    description: {
      en: "Building LLM apps with retrieval-augmented generation.",
      ko: "검색 증강 생성(RAG) 기반 LLM 앱을 만듭니다.",
    },
    skills: [
      "Python",
      "LLM APIs",
      "RAG Pipelines",
      "Vector Databases",
      "Embeddings",
      "Prompt Engineering",
    ],
  },
];
