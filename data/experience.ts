import type { TimelineEntry } from "@/types/content";

/**
 * Real education, training, and milestones (from CV).
 * Entries render newest-first in the order listed here.
 */
export const timeline: TimelineEntry[] = [
  {
    id: "kshrd-advanced",
    kind: "education",
    period: { en: "Jul — Dec 2026", ko: "2026년 7월 — 12월", km: "កក្កដា — ធ្នូ ២០២៦" },
    title: {
      en: "Advanced Course — AI Engineering & DevOps (630 hours)",
      ko: "심화 과정 — AI 엔지니어링 & DevOps (630시간)",
      km: "វគ្គកម្រិតខ្ពស់ — វិស្វកម្ម AI និង DevOps (៦៣០ ម៉ោង)",
    },
    org: {
      en: "Korea Software HRD Center (KSHRD)",
      ko: "한국소프트웨어 HRD 센터 (KSHRD)",
      km: "មជ្ឈមណ្ឌល Korea Software HRD (KSHRD)",
    },
    description: {
      en: "Full-time 630-hour programme, 14th generation. Core track — AI Engineering: Mastering Local LLMs: deploying and optimising open models with Python, Ollama, vLLM and Hugging Face, and building RAG pipelines with LangChain and LlamaIndex. Additional track — DevOps Engineering: Linux administration, Docker and Docker Compose, Kubernetes, Jenkins, Argo CD, and cloud infrastructure management.",
      ko: "14기 풀타임 630시간 과정입니다. 핵심 트랙은 'AI 엔지니어링 — 로컬 LLM 마스터하기'로, Python·Ollama·vLLM·Hugging Face로 오픈 모델을 배포·최적화하고 LangChain과 LlamaIndex로 RAG 파이프라인을 구축했습니다. 추가 트랙은 DevOps 엔지니어링으로, Linux 운영, Docker와 Docker Compose, 쿠버네티스, Jenkins, Argo CD, 클라우드 인프라 관리를 다뤘습니다.",
      km: "កម្មវិធីពេញម៉ោង ៦៣០ ម៉ោង ជំនាន់ទី ១៤។ ផ្នែកស្នូល — វិស្វកម្ម AI៖ ជំនាញលើ LLM ក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួន៖ ការដាក់ឱ្យដំណើរការ និងបង្កើនប្រសិទ្ធភាពគំរូបើកចំហរដោយប្រើ Python, Ollama, vLLM និង Hugging Face ព្រមទាំងការសាងសង់ pipeline RAG ជាមួយ LangChain និង LlamaIndex។ ផ្នែកបន្ថែម — វិស្វកម្ម DevOps៖ ការគ្រប់គ្រង Linux, Docker និង Docker Compose, Kubernetes, Jenkins, Argo CD និងការគ្រប់គ្រងហេដ្ឋារចនាសម្ព័ន្ធ cloud។",
    },
    tech: ["Python", "Ollama", "vLLM", "LangChain", "Kubernetes", "Argo CD"],
  },
  {
    id: "kshrd-basic",
    kind: "education",
    period: { en: "Feb — Jul 2026", ko: "2026년 2월 — 7월", km: "កុម្ភៈ — កក្កដា ២០២៦" },
    title: {
      en: "Basic Course — Software Experts Training (810 hours)",
      ko: "기본 과정 — 풀스택 개발 (810시간)",
      km: "វគ្គមូលដ្ឋាន — ការអភិវឌ្ឍ Full-Stack (៨១០ ម៉ោង)",
    },
    org: {
      en: "Korea Software HRD Center (KSHRD)",
      ko: "한국소프트웨어 HRD 센터 (KSHRD)",
      km: "មជ្ឈមណ្ឌល Korea Software HRD (KSHRD)",
    },
    description: {
      en: "Intensive 810-hour program (7.5 hours a day, Mon–Fri): Java (J2SE, J2EE with Maven & MVC), web development (HTML, CSS, JavaScript, Tailwind CSS, Next.js), Spring (Spring Boot, MyBatis, RESTful services, Spring Security, JWT, Thymeleaf), data modeling with PostgreSQL, plus Linux, Docker, Git/GitHub, UI/UX, and AI coding tools.",
      ko: "810시간 집중 과정(주 5일, 하루 7.5시간): Java(J2SE, Maven·MVC 기반 J2EE), 웹 개발(HTML, CSS, JavaScript, Tailwind CSS, Next.js), Spring(Spring Boot, MyBatis, RESTful 서비스, Spring Security, JWT, Thymeleaf), PostgreSQL 데이터 모델링, 그리고 Linux, Docker, Git/GitHub, UI/UX, AI 코딩 도구까지 다뤘습니다.",
      km: "កម្មវិធីសិក្សាដ៏ម៉ត់ចត់ ៨១០ ម៉ោង (៧,៥ ម៉ោងក្នុងមួយថ្ងៃ ចន្ទ–សុក្រ)៖ Java (J2SE, J2EE ជាមួយ Maven និង MVC), ការអភិវឌ្ឍគេហទំព័រ (HTML, CSS, JavaScript, Tailwind CSS, Next.js), Spring (Spring Boot, MyBatis, សេវា RESTful, Spring Security, JWT, Thymeleaf), ការបង្កើតគំរូទិន្នន័យជាមួយ PostgreSQL ព្រមទាំង Linux, Docker, Git/GitHub, UI/UX និងឧបករណ៍សរសេរកូដដោយ AI។",
    },
    tech: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    id: "cadt-degree",
    kind: "education",
    period: { en: "2022 — 2026", ko: "2022 — 2026", km: "២០២២ — ២០២៦" },
    title: {
      en: "BSc in Computer Science",
      ko: "컴퓨터 과학 학사",
      km: "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ",
    },
    org: {
      en: "Cambodia Academy of Digital Technology",
      ko: "캄보디아 디지털 기술 아카데미",
      km: "បណ្ឌិតសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា",
    },
    description: {
      en: "Bachelor's degree covering programming foundations, data structures, databases, networking, and software engineering.",
      ko: "프로그래밍 기초, 자료구조, 데이터베이스, 네트워킹, 소프트웨어 공학을 다룬 학사 과정입니다.",
      km: "សញ្ញាបត្របរិញ្ញាបត្រដែលគ្របដណ្តប់លើមូលដ្ឋានគ្រឹះនៃការសរសេរកម្មវិធី រចនាសម្ព័ន្ធទិន្នន័យ មូលដ្ឋានទិន្នន័យ បណ្តាញ និងវិស្វកម្មសូហ្វវែរ។",
    },
  },
  {
    id: "robocon-2024",
    kind: "milestone",
    period: { en: "2024 — 2025", ko: "2024 — 2025", km: "២០២៤ — ២០២៥" },
    title: {
      en: "Volunteer Organizer — ROBOCON Cambodia 2024",
      ko: "자원봉사 운영진 — ROBOCON 캄보디아 2024",
      km: "អ្នកស្ម័គ្រចិត្តរៀបចំកម្មវិធី — ROBOCON កម្ពុជា ២០២៤",
    },
    org: { en: "ROBOCON Cambodia", ko: "ROBOCON 캄보디아", km: "ROBOCON កម្ពុជា" },
    description: {
      en: "Helped organize Cambodia's national robotics contest — coordinating logistics and supporting participating teams on event days.",
      ko: "캄보디아 전국 로봇 경진대회 운영을 도우며, 행사 당일 물류 조율과 참가 팀 지원을 담당했습니다.",
      km: "បានជួយរៀបចំការប្រកួតមនុស្សយន្តថ្នាក់ជាតិរបស់កម្ពុជា — សម្របសម្រួលការដ្ឋានរៀបចំ និងជួយគាំទ្រក្រុមចូលរួមក្នុងថ្ងៃប្រកួត។",
    },
  },
  {
    id: "futurebit-uiux",
    kind: "education",
    period: { en: "2024 — 2025", ko: "2024 — 2025", km: "២០២៤ — ២០២៥" },
    title: {
      en: "UX/UI Design Short Course",
      ko: "UX/UI 디자인 단기 과정",
      km: "វគ្គខ្លីរចនា UX/UI",
    },
    org: { en: "Future Bit", ko: "Future Bit", km: "Future Bit" },
    description: {
      en: "Short course on user experience and interface design — the foundation behind my love of clean, accessible frontends.",
      ko: "사용자 경험과 인터페이스 디자인 단기 과정 — 깔끔하고 접근성 높은 프런트엔드를 좋아하게 된 바탕입니다.",
      km: "វគ្គខ្លីស្តីពីបទពិសោធន៍អ្នកប្រើប្រាស់ និងការរចនាផ្ទាំងប្រើប្រាស់ — ជាមូលដ្ឋានដែលធ្វើឱ្យខ្ញុំស្រលាញ់ frontend ស្អាត និងងាយស្រួលចូលប្រើ។",
    },
  },
  {
    id: "etec-2022",
    kind: "education",
    period: { en: "2022 — 2025", ko: "2022 — 2025", km: "២០២២ — ២០២៥" },
    title: {
      en: "C/C++, OOP & PHP/Laravel Courses",
      ko: "C/C++, 객체지향 & PHP/Laravel 과정",
      km: "វគ្គសិក្សា C/C++, OOP និង PHP/Laravel",
    },
    org: { en: "ETEC Training Center", ko: "ETEC 트레이닝 센터", km: "មជ្ឈមណ្ឌលបណ្តុះបណ្តាល ETEC" },
    description: {
      en: "Supplementary programming courses taken alongside my degree — C and C++, object-oriented programming, and web development with PHP and Laravel.",
      ko: "학위 과정과 병행하여 수강한 보충 프로그래밍 과정 — C와 C++, 객체지향 프로그래밍, 그리고 PHP와 Laravel을 활용한 웹 개발입니다.",
      km: "វគ្គសិក្សាសរសេរកម្មវិធីបន្ថែម ដែលបានរៀនស្របពេលជាមួយការសិក្សាថ្នាក់បរិញ្ញាបត្រ — C និង C++, ការសរសេរកម្មវិធីតាមបែប OOP និងការអភិវឌ្ឍគេហទំព័រដោយប្រើ PHP និង Laravel។",
    },
    tech: ["C", "C++", "OOP", "PHP", "Laravel"],
  },
  {
    id: "highschool-2021",
    kind: "education",
    period: { en: "2021 — 2022", ko: "2021 — 2022", km: "២០២១ — ២០២២" },
    title: {
      en: "High School Certificate",
      ko: "고등학교 졸업",
      km: "សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ",
    },
    org: {
      en: "Sereypheap High School, Kandal Province",
      ko: "깐달주 세레이피업 고등학교",
      km: "វិទ្យាល័យសិរីភាព ខេត្តកណ្តាល",
    },
    description: {
      en: "Graduated high school in Kandal Province before starting my computer science journey.",
      ko: "컴퓨터 과학 여정을 시작하기 전, 깐달주에서 고등학교를 졸업했습니다.",
      km: "បានបញ្ចប់ការសិក្សាថ្នាក់មធ្យមសិក្សានៅខេត្តកណ្តាល មុនពេលចាប់ផ្តើមដំណើរវិទ្យាសាស្ត្រកុំព្យូទ័ររបស់ខ្ញុំ។",
    },
  },
];
