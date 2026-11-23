import type { Localized } from "@/types/content";

/** UI chrome strings (navigation, buttons, form labels) in both languages. */
export const ui = {
  nav: {
    home: { en: "Home", ko: "홈" },
    about: { en: "About", ko: "소개" },
    skills: { en: "Skills", ko: "기술" },
    experience: { en: "Experience", ko: "경력" },
    projects: { en: "Projects", ko: "프로젝트" },
    journey: { en: "Journey", ko: "성장 과정" },
    contact: { en: "Contact", ko: "연락처" },
  },
  hero: {
    greeting: { en: "Hi, my name is", ko: "안녕하세요, 저는" },
    viewWork: { en: "View My Work", ko: "프로젝트 보기" },
    contactMe: { en: "Contact Me", ko: "연락하기" },
    scroll: { en: "Scroll to explore", ko: "스크롤하여 살펴보기" },
    openToWork: { en: "Open to opportunities", ko: "구직 중" },
  },
  about: {
    eyebrow: { en: "About Me", ko: "소개" },
    title: {
      en: "A junior engineer who loves the whole pipeline",
      ko: "파이프라인 전체를 사랑하는 주니어 엔지니어",
    },
    philosophyLabel: { en: "Development philosophy", ko: "개발 철학" },
    interestsLabel: { en: "Interests", ko: "관심사" },
    educationLabel: { en: "Education", ko: "학력" },
    educationValue: {
      en: "BSc Computer Science, Cambodia Academy of Digital Technology",
      ko: "캄보디아 디지털 기술 아카데미 컴퓨터 과학 학사",
    },
    learningLabel: { en: "Currently learning", ko: "현재 학습 중" },
    learningValue: {
      en: "Kubernetes, Terraform, Korean",
      ko: "쿠버네티스, Terraform, 한국어",
    },
    locationLabel: { en: "Based in", ko: "거주지" },
    downloadResume: { en: "Download Resume", ko: "이력서 다운로드" },
    galleryLabel: { en: "Activities & Moments", ko: "활동과 일상" },
  },
  skills: {
    eyebrow: { en: "Technical Skills", ko: "기술 스택" },
    title: { en: "Tools I build and ship with", ko: "제가 만들고 배포하는 데 쓰는 도구들" },
    note: {
      en: "Technologies I use in projects and training — always expanding.",
      ko: "프로젝트와 교육에서 사용하는 기술들 — 계속 확장 중입니다.",
    },
  },
  experience: {
    eyebrow: { en: "Experience & Education", ko: "경력 & 학력" },
    title: { en: "The path so far", ko: "지금까지의 여정" },
    note: {
      en: "From an 810-hour full-stack bootcamp to advanced DevOps & AI training — still going.",
      ko: "810시간 풀스택 부트캠프부터 DevOps & AI 심화 교육까지 — 계속 성장 중입니다.",
    },
    kinds: {
      education: { en: "Education", ko: "학력" },
      work: { en: "Experience", ko: "경력" },
      milestone: { en: "Milestone", ko: "마일스톤" },
    },
  },
  projects: {
    eyebrow: { en: "Featured Projects", ko: "주요 프로젝트" },
    title: { en: "Things I've built while learning", ko: "배우면서 만든 것들" },
    filters: {
      all: { en: "All", ko: "전체" },
      fullstack: { en: "Full-Stack", ko: "풀스택" },
      frontend: { en: "Frontend", ko: "프런트엔드" },
      devops: { en: "DevOps", ko: "DevOps" },
      ai: { en: "AI", ko: "AI" },
    },
    viewDetails: { en: "View details", ko: "자세히 보기" },
    code: { en: "Code", ko: "코드" },
    liveDemo: { en: "Live demo", ko: "라이브 데모" },
    linksSoon: { en: "Links coming soon", ko: "링크 준비 중" },
    close: { en: "Close", ko: "닫기" },
    techUsed: { en: "Technology stack", ko: "기술 스택" },
  },
  journey: {
    eyebrow: { en: "Development Journey", ko: "성장 여정" },
    title: { en: "Growing in public", ko: "성장하는 과정" },
    note: {
      en: "Where I am, how I work, and where I'm headed as a junior engineer.",
      ko: "주니어 엔지니어로서 현재 위치, 일하는 방식, 그리고 나아갈 방향입니다.",
    },
  },
  contact: {
    eyebrow: { en: "Contact", ko: "연락처" },
    title: { en: "Let's build something together", ko: "함께 무언가를 만들어요" },
    intro: {
      en: "I'm open to junior roles, internships, and collaboration. Send a message and I'll get back to you soon.",
      ko: "주니어 포지션, 인턴십, 협업 제안을 환영합니다. 메시지를 보내주시면 곧 답변드리겠습니다.",
    },
    name: { en: "Name", ko: "이름" },
    email: { en: "Email", ko: "이메일" },
    message: { en: "Message", ko: "메시지" },
    namePlaceholder: { en: "Your name", ko: "성함을 입력하세요" },
    emailPlaceholder: { en: "you@example.com", ko: "you@example.com" },
    messagePlaceholder: {
      en: "Tell me about your project or opportunity…",
      ko: "프로젝트나 기회에 대해 알려주세요…",
    },
    send: { en: "Send via email app", ko: "메일 앱으로 보내기" },
    errors: {
      nameRequired: { en: "Please enter your name.", ko: "이름을 입력해주세요." },
      emailRequired: { en: "Please enter your email.", ko: "이메일을 입력해주세요." },
      emailInvalid: {
        en: "That email address doesn't look valid.",
        ko: "올바른 이메일 주소가 아닙니다.",
      },
      messageRequired: {
        en: "Please write a message (at least 10 characters).",
        ko: "메시지를 입력해주세요 (최소 10자).",
      },
    },
    notConfigured: {
      en: "Direct form delivery isn't configured yet — this button opens your email app with the message pre-filled.",
      ko: "직접 전송 기능은 아직 설정되지 않았습니다 — 이 버튼은 메시지가 미리 작성된 상태로 메일 앱을 엽니다.",
    },
    mailtoOpened: {
      en: "Your email app should have opened. If it didn't, email me directly at",
      ko: "메일 앱이 열렸을 것입니다. 열리지 않았다면 직접 이메일을 보내주세요:",
    },
  },
  footer: {
    backToTop: { en: "Back to top", ko: "맨 위로" },
    rights: { en: "All rights reserved.", ko: "All rights reserved." },
    builtWith: {
      en: "Built with Next.js, Tailwind CSS & Motion",
      ko: "Next.js, Tailwind CSS & Motion으로 제작",
    },
  },
  command: {
    open: { en: "Open command palette", ko: "명령 팔레트 열기" },
    placeholder: { en: "Type a command or search…", ko: "명령어 또는 검색어 입력…" },
    noResults: { en: "No results for", ko: "검색 결과 없음:" },
    sections: { en: "Sections", ko: "섹션" },
    actions: { en: "Actions", ko: "동작" },
    lightTheme: { en: "Switch to light theme", ko: "라이트 테마로 전환" },
    darkTheme: { en: "Switch to dark theme", ko: "다크 테마로 전환" },
    switchLang: { en: "한국어로 전환", ko: "Switch to English" },
    resume: { en: "Download resume", ko: "이력서 다운로드" },
    email: { en: "Send me an email", ko: "이메일 보내기" },
    navigate: { en: "navigate", ko: "이동" },
    select: { en: "select", ko: "선택" },
    close: { en: "close", ko: "닫기" },
  },
  a11y: {
    skipToContent: { en: "Skip to content", ko: "본문으로 건너뛰기" },
    toggleTheme: { en: "Toggle theme", ko: "테마 전환" },
    openMenu: { en: "Open navigation menu", ko: "메뉴 열기" },
    closeMenu: { en: "Close navigation menu", ko: "메뉴 닫기" },
    switchLang: { en: "한국어로 보기", ko: "View in English" },
    playMusic: { en: "Play ambient jazz", ko: "재즈 음악 재생" },
    pauseMusic: { en: "Pause ambient jazz", ko: "재즈 음악 일시정지" },
  },
} satisfies Record<string, Record<string, Localized | Record<string, Localized>>>;
