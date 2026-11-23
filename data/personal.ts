import type { Personal } from "@/types/content";

/**
 * ============================================================
 * PLACEHOLDER CONTENT — edit this file to personalize the site.
 * Every identity string on the website comes from here.
 * ============================================================
 */
export const personal: Personal = {
  name: "Tip Dalin",
  nameKo: "팁 달린",
  title: {
    en: "Junior DevOps Engineer",
    ko: "주니어 DevOps 엔지니어",
  },
  tagline: {
    en: "Building, shipping, and automating — one pipeline at a time.",
    ko: "하나의 파이프라인씩, 만들고 배포하고 자동화합니다.",
  },
  heroDescription: {
    en: "Junior developer focused on full-stack development and DevOps engineering. I enjoy turning ideas into reliable products — from clean, accessible frontends to automated deployment pipelines.",
    ko: "풀스택 개발과 DevOps 엔지니어링에 집중하는 주니어 개발자입니다. 깔끔하고 접근성 높은 프런트엔드부터 자동화된 배포 파이프라인까지, 아이디어를 신뢰할 수 있는 제품으로 만드는 일을 좋아합니다.",
  },
  aboutIntro: [
    {
      en: "Hi! I'm Dalin, a junior developer who loves working across the whole stack. I started with web fundamentals — HTML, CSS, and JavaScript — then grew into React, Next.js, and Spring Boot, and discovered a real passion for DevOps along the way.",
      ko: "안녕하세요! 스택 전반을 다루는 것을 좋아하는 주니어 개발자 달린입니다. HTML, CSS, JavaScript 같은 웹 기초부터 시작해 React, Next.js, Spring Boot로 성장했고, 그 과정에서 DevOps에 대한 진정한 열정을 발견했습니다.",
    },
    {
      en: "These days I spend most of my time containerizing applications, writing CI/CD pipelines, and learning how production systems stay healthy at scale. I believe great software is shipped, observed, and improved — not just written.",
      ko: "요즘은 애플리케이션 컨테이너화, CI/CD 파이프라인 작성, 그리고 프로덕션 시스템이 대규모에서 어떻게 안정적으로 운영되는지 배우는 데 대부분의 시간을 보냅니다. 좋은 소프트웨어는 작성되는 것만이 아니라 배포되고, 관찰되고, 개선되는 것이라고 믿습니다.",
    },
  ],
  philosophy: {
    en: "Ship small, ship often, automate everything that hurts twice.",
    ko: "작게 자주 배포하고, 두 번 아픈 일은 모두 자동화하자.",
  },
  interests: [
    { en: "Cloud infrastructure", ko: "클라우드 인프라" },
    { en: "UI/UX design", ko: "UI/UX 디자인" },
    { en: "Open source", ko: "오픈 소스" },
    { en: "Automation", ko: "자동화" },
    { en: "Learning Korean", ko: "한국어 공부" },
  ],
  location: {
    en: "Phnom Penh, Cambodia", // PLACEHOLDER
    ko: "캄보디아 프놈펜", // PLACEHOLDER
  },
  email: "dalintip12@gmail.com",
  resumeUrl: "/resume.pdf", // PLACEHOLDER — replace public/resume.pdf with your real resume
  socials: [
    { label: "GitHub", href: "https://github.com/Tipdalin", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dalin-tip-656b542b4/", icon: "linkedin" },
    { label: "Telegram", href: "https://t.me/Lyn1905", icon: "telegram" },
    { label: "Facebook", href: "https://www.facebook.com/Dalin1905", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/eundal.lyn/", icon: "instagram" },
    { label: "Email", href: "mailto:dalintip12@gmail.com", icon: "mail" },
  ],
};
