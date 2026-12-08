import type { SkillCategory } from "@/types/content";

/**
 * Editable example skills — technologies I work with or am actively learning.
 * These are not claims of expertise levels; no made-up percentages here.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: { en: "Frontend", ko: "프런트엔드", km: "Frontend" },
    description: {
      en: "Building responsive, accessible interfaces.",
      ko: "반응형의 접근성 높은 인터페이스를 만듭니다.",
      km: "បង្កើតផ្ទាំងប្រើប្រាស់ដែលឆ្លើយតប និងងាយស្រួលចូលប្រើ។",
    },
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: { en: "Backend", ko: "백엔드", km: "Backend" },
    description: {
      en: "Designing APIs and server-side logic.",
      ko: "API와 서버 사이드 로직을 설계합니다.",
      km: "រចនា API និងតក្កវិជ្ជាផ្នែកខាងម៉ាស៊ីនបម្រើ។",
    },
    skills: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    id: "databases",
    title: { en: "Databases", ko: "데이터베이스", km: "មូលដ្ឋានទិន្នន័យ" },
    description: {
      en: "Modeling and querying relational data.",
      ko: "관계형 데이터를 모델링하고 쿼리합니다.",
      km: "បង្កើតគំរូ និងសួរទិន្នន័យបែបទំនាក់ទំនង។",
    },
    skills: ["PostgreSQL", "MySQL"],
  },
  {
    id: "devops",
    title: { en: "DevOps & Tools", ko: "DevOps & 도구", km: "DevOps និងឧបករណ៍" },
    description: {
      en: "Automating builds, deploys, and operations.",
      ko: "빌드, 배포, 운영을 자동화합니다.",
      km: "ធ្វើស្វ័យប្រវត្តិកម្មលើការ build ការដាក់ឱ្យប្រើ និងប្រតិបត្តិការ។",
    },
    skills: [
      "Linux",
      "Git",
      "GitHub",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Jenkins",
      "Argo CD",
    ],
  },
  {
    id: "ai",
    title: { en: "AI Engineering", ko: "AI 엔지니어링", km: "វិស្វកម្ម AI" },
    description: {
      en: "Building LLM apps with retrieval-augmented generation.",
      ko: "검색 증강 생성(RAG) 기반 LLM 앱을 만듭니다.",
      km: "បង្កើតកម្មវិធី LLM ដោយប្រើបច្ចេកទេស RAG។",
    },
    skills: [
      "Python",
      "Ollama",
      "vLLM",
      "Hugging Face",
      "LangChain",
      "LlamaIndex",
      "RAG Pipelines",
      "Vector Databases",
    ],
  },
];
