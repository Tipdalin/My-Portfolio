import type { Locale, Localized } from "@/types/content";

/**
 * Display names of each language, in every language. Used by the navbar
 * switcher and the command palette to name the *target* language without
 * concatenating fragments.
 */
export const langNames: Record<Locale, Localized> = {
  en: { en: "English", ko: "영어", km: "ភាសាអង់គ្លេស" },
  ko: { en: "Korean", ko: "한국어", km: "ភាសាកូរ៉េ" },
  km: { en: "Khmer", ko: "크메르어", km: "ភាសាខ្មែរ" },
};

/** Short code shown on the navbar language button. */
export const langCodes: Record<Locale, string> = {
  en: "EN",
  ko: "KO",
  km: "KM",
};

/** UI chrome strings (navigation, buttons, form labels) in every language. */
export const ui = {
  nav: {
    home: { en: "Home", ko: "홈", km: "ទំព័រដើម" },
    about: { en: "About", ko: "소개", km: "អំពីខ្ញុំ" },
    skills: { en: "Skills", ko: "기술", km: "ជំនាញ" },
    experience: { en: "Experience", ko: "경력", km: "បទពិសោធន៍" },
    projects: { en: "Projects", ko: "프로젝트", km: "គម្រោង" },
    journey: { en: "Journey", ko: "성장 과정", km: "ដំណើរ" },
    contact: { en: "Contact", ko: "연락처", km: "ទំនាក់ទំនង" },
  },
  hero: {
    greeting: { en: "Hi, my name is", ko: "안녕하세요, 저는", km: "សួស្តី ខ្ញុំឈ្មោះ" },
    viewWork: { en: "View My Work", ko: "프로젝트 보기", km: "មើលការងាររបស់ខ្ញុំ" },
    contactMe: { en: "Contact Me", ko: "연락하기", km: "ទាក់ទងខ្ញុំ" },
    scroll: { en: "Scroll to explore", ko: "스크롤하여 살펴보기", km: "រំកិលចុះ ដើម្បីមើលបន្ត" },
    openToWork: { en: "Open to opportunities", ko: "구직 중", km: "ត្រៀមរកឱកាសការងារ" },
  },
  about: {
    eyebrow: { en: "About Me", ko: "소개", km: "អំពីខ្ញុំ" },
    title: {
      en: "A junior engineer who loves the whole pipeline",
      ko: "파이프라인 전체를 사랑하는 주니어 엔지니어",
      km: "វិស្វករកម្រិតដំបូង ដែលស្រលាញ់ pipeline ទាំងមូល",
    },
    philosophyLabel: { en: "Development philosophy", ko: "개발 철학", km: "ទស្សនៈអភិវឌ្ឍន៍" },
    interestsLabel: { en: "Interests", ko: "관심사", km: "ចំណាប់អារម្មណ៍" },
    educationLabel: { en: "Education", ko: "학력", km: "ការអប់រំ" },
    educationValue: {
      en: "BSc Computer Science, Cambodia Academy of Digital Technology",
      ko: "캄보디아 디지털 기술 아카데미 컴퓨터 과학 학사",
      km: "បរិញ្ញាបត្រវិទ្យាសាស្ត្រកុំព្យូទ័រ បណ្ឌិតសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា",
    },
    learningLabel: { en: "Currently learning", ko: "현재 학습 중", km: "កំពុងសិក្សា" },
    learningValue: {
      en: "Kubernetes, Terraform, Korean",
      ko: "쿠버네티스, Terraform, 한국어",
      km: "Kubernetes, Terraform, ភាសាកូរ៉េ",
    },
    locationLabel: { en: "Based in", ko: "거주지", km: "ទីតាំង" },
    downloadResume: { en: "Download Resume", ko: "이력서 다운로드", km: "ទាញយក Resume" },
    galleryLabel: { en: "Activities & Moments", ko: "활동과 일상", km: "សកម្មភាព និងការចងចាំ" },
  },
  skills: {
    eyebrow: { en: "Technical Skills", ko: "기술 스택", km: "ជំនាញបច្ចេកទេស" },
    title: {
      en: "Tools I build and ship with",
      ko: "제가 만들고 배포하는 데 쓰는 도구들",
      km: "ឧបករណ៍ដែលខ្ញុំប្រើបង្កើត និងដាក់ឱ្យប្រើ",
    },
    note: {
      en: "Technologies I use in projects and training — always expanding.",
      ko: "프로젝트와 교육에서 사용하는 기술들 — 계속 확장 중입니다.",
      km: "បច្ចេកវិទ្យាដែលខ្ញុំប្រើក្នុងគម្រោង និងការបណ្តុះបណ្តាល — កំពុងបន្តពង្រីកជារៀងរហូត។",
    },
  },
  experience: {
    eyebrow: { en: "Experience & Education", ko: "경력 & 학력", km: "បទពិសោធន៍ និងការអប់រំ" },
    title: { en: "The path so far", ko: "지금까지의 여정", km: "ដំណើរមកដល់ពេលនេះ" },
    note: {
      en: "From an 810-hour full-stack bootcamp to advanced DevOps & AI training — still going.",
      ko: "810시간 풀스택 부트캠프부터 DevOps & AI 심화 교육까지 — 계속 성장 중입니다.",
      km: "ចាប់ពីវគ្គបណ្តុះបណ្តាល full-stack ៨១០ ម៉ោង រហូតដល់ការបណ្តុះបណ្តាល DevOps និង AI កម្រិតខ្ពស់ — នៅតែបន្តដំណើរ។",
    },
    kinds: {
      education: { en: "Education", ko: "학력", km: "ការអប់រំ" },
      work: { en: "Experience", ko: "경력", km: "បទពិសោធន៍" },
      milestone: { en: "Milestone", ko: "마일스톤", km: "សមិទ្ធផល" },
    },
    achievements: {
      title: { en: "Awards & recognition", ko: "수상 & 활동", km: "ពានរង្វាន់ និងការទទួលស្គាល់" },
    },
    certificates: {
      title: { en: "Certificates", ko: "수료증 & 자격", km: "វិញ្ញាបនបត្រ" },
      note: {
        en: "Signatures are redacted. Open a certificate to view it full size.",
        ko: "서명은 가려져 있습니다. 원본 크기로 보려면 수료증을 여세요.",
        km: "ហត្ថលេខាត្រូវបានលាក់។ ចុចលើវិញ្ញាបនបត្រ ដើម្បីមើលទំហំពេញ។",
      },
      view: { en: "Open full size", ko: "원본 크기로 보기", km: "មើលទំហំពេញ" },
    },
  },
  projects: {
    eyebrow: { en: "Featured Projects", ko: "주요 프로젝트", km: "គម្រោងសំខាន់ៗ" },
    title: {
      en: "Things I've built while learning",
      ko: "배우면서 만든 것들",
      km: "អ្វីដែលខ្ញុំបានបង្កើតកំឡុងពេលសិក្សា",
    },
    filters: {
      all: { en: "All", ko: "전체", km: "ទាំងអស់" },
      fullstack: { en: "Full-Stack", ko: "풀스택", km: "Full-Stack" },
      frontend: { en: "Frontend", ko: "프런트엔드", km: "Frontend" },
      devops: { en: "DevOps", ko: "DevOps", km: "DevOps" },
      ai: { en: "AI", ko: "AI", km: "AI" },
    },
    viewDetails: { en: "View details", ko: "자세히 보기", km: "មើលលម្អិត" },
    code: { en: "Code", ko: "코드", km: "កូដ" },
    liveDemo: { en: "Live demo", ko: "라이브 데모", km: "Demo ផ្ទាល់" },
    linksSoon: { en: "Links coming soon", ko: "링크 준비 중", km: "តំណនឹងមានឆាប់ៗ" },
    close: { en: "Close", ko: "닫기", km: "បិទ" },
    techUsed: { en: "Technology stack", ko: "기술 스택", km: "បច្ចេកវិទ្យាដែលប្រើ" },
    myRole: { en: "My role", ko: "담당 역할", km: "តួនាទីរបស់ខ្ញុំ" },
    teamNote: {
      en: "Team project — built during the KSHRD courses.",
      ko: "팀 프로젝트 — KSHRD 과정에서 제작했습니다.",
      km: "គម្រោងជាក្រុម — បង្កើតឡើងកំឡុងវគ្គសិក្សា KSHRD។",
    },
  },
  journey: {
    eyebrow: { en: "Development Journey", ko: "성장 여정", km: "ដំណើរអភិវឌ្ឍន៍" },
    title: { en: "Growing in public", ko: "성장하는 과정", km: "រីកចម្រើនជាសាធារណៈ" },
    note: {
      en: "Where I am, how I work, and where I'm headed as a junior engineer.",
      ko: "주니어 엔지니어로서 현재 위치, 일하는 방식, 그리고 나아갈 방향입니다.",
      km: "កន្លែងដែលខ្ញុំនៅ របៀបដែលខ្ញុំធ្វើការ និងទិសដែលខ្ញុំកំពុងឆ្ពោះទៅ ជាវិស្វករកម្រិតដំបូង។",
    },
  },
  contact: {
    eyebrow: { en: "Contact", ko: "연락처", km: "ទំនាក់ទំនង" },
    title: {
      en: "Let's build something together",
      ko: "함께 무언가를 만들어요",
      km: "មកបង្កើតអ្វីមួយជាមួយគ្នា",
    },
    intro: {
      en: "I'm open to junior roles, internships, and collaboration. Send a message and I'll get back to you soon.",
      ko: "주니어 포지션, 인턴십, 협업 제안을 환영합니다. 메시지를 보내주시면 곧 답변드리겠습니다.",
      km: "ខ្ញុំបើកចំហរសម្រាប់មុខតំណែងកម្រិតដំបូង កម្មសិក្សា និងការសហការ។ សូមផ្ញើសារមក ហើយខ្ញុំនឹងឆ្លើយតបវិញឆាប់ៗ។",
    },
    name: { en: "Name", ko: "이름", km: "ឈ្មោះ" },
    email: { en: "Email", ko: "이메일", km: "អ៊ីមែល" },
    message: { en: "Message", ko: "메시지", km: "សារ" },
    namePlaceholder: { en: "Your name", ko: "성함을 입력하세요", km: "ឈ្មោះរបស់អ្នក" },
    emailPlaceholder: { en: "you@example.com", ko: "you@example.com", km: "you@example.com" },
    messagePlaceholder: {
      en: "Tell me about your project or opportunity…",
      ko: "프로젝트나 기회에 대해 알려주세요…",
      km: "ប្រាប់ខ្ញុំអំពីគម្រោង ឬឱកាសរបស់អ្នក…",
    },
    send: { en: "Send via email app", ko: "메일 앱으로 보내기", km: "ផ្ញើតាមកម្មវិធីអ៊ីមែល" },
    errors: {
      nameRequired: {
        en: "Please enter your name.",
        ko: "이름을 입력해주세요.",
        km: "សូមបញ្ចូលឈ្មោះរបស់អ្នក។",
      },
      emailRequired: {
        en: "Please enter your email.",
        ko: "이메일을 입력해주세요.",
        km: "សូមបញ្ចូលអ៊ីមែលរបស់អ្នក។",
      },
      emailInvalid: {
        en: "That email address doesn't look valid.",
        ko: "올바른 이메일 주소가 아닙니다.",
        km: "អាសយដ្ឋានអ៊ីមែលនេះមិនត្រឹមត្រូវទេ។",
      },
      messageRequired: {
        en: "Please write a message (at least 10 characters).",
        ko: "메시지를 입력해주세요 (최소 10자).",
        km: "សូមសរសេរសារ (យ៉ាងតិច ១០ តួអក្សរ)។",
      },
    },
    notConfigured: {
      en: "Direct form delivery isn't configured yet — this button opens your email app with the message pre-filled.",
      ko: "직접 전송 기능은 아직 설정되지 않았습니다 — 이 버튼은 메시지가 미리 작성된 상태로 메일 앱을 엽니다.",
      km: "ការផ្ញើតាមទម្រង់ដោយផ្ទាល់មិនទាន់បានកំណត់ទេ — ប៊ូតុងនេះនឹងបើកកម្មវិធីអ៊ីមែលរបស់អ្នក ជាមួយសារដែលបានបំពេញស្រាប់។",
    },
    mailtoOpened: {
      en: "Your email app should have opened. If it didn't, email me directly at",
      ko: "메일 앱이 열렸을 것입니다. 열리지 않았다면 직접 이메일을 보내주세요:",
      km: "កម្មវិធីអ៊ីមែលរបស់អ្នកគួរតែបានបើក។ ប្រសិនបើមិនបើកទេ សូមផ្ញើអ៊ីមែលមកខ្ញុំដោយផ្ទាល់តាម",
    },
  },
  footer: {
    backToTop: { en: "Back to top", ko: "맨 위로", km: "ត្រឡប់ទៅខាងលើ" },
    rights: { en: "All rights reserved.", ko: "All rights reserved.", km: "រក្សាសិទ្ធិគ្រប់បែបយ៉ាង។" },
    builtWith: {
      en: "Built with Next.js, Tailwind CSS & Motion",
      ko: "Next.js, Tailwind CSS & Motion으로 제작",
      km: "បង្កើតដោយ Next.js, Tailwind CSS និង Motion",
    },
  },
  command: {
    open: { en: "Open command palette", ko: "명령 팔레트 열기", km: "បើកផ្ទាំងបញ្ជា" },
    placeholder: {
      en: "Type a command or search…",
      ko: "명령어 또는 검색어 입력…",
      km: "បញ្ចូលបញ្ជា ឬពាក្យស្វែងរក…",
    },
    noResults: { en: "No results for", ko: "검색 결과 없음:", km: "រកមិនឃើញលទ្ធផលសម្រាប់៖" },
    sections: { en: "Sections", ko: "섹션", km: "ផ្នែក" },
    actions: { en: "Actions", ko: "동작", km: "សកម្មភាព" },
    lightTheme: {
      en: "Switch to light theme",
      ko: "라이트 테마로 전환",
      km: "ប្តូរទៅផ្ទាំងពណ៌ស្រាល",
    },
    darkTheme: { en: "Switch to dark theme", ko: "다크 테마로 전환", km: "ប្តូរទៅផ្ទាំងពណ៌ងងឹត" },
    /** `{lang}` is replaced with the target language's name — see formatLang(). */
    switchLang: { en: "Switch to {lang}", ko: "{lang}로 전환", km: "ប្តូរទៅ{lang}" },
    resume: { en: "Download resume", ko: "이력서 다운로드", km: "ទាញយក Resume" },
    email: { en: "Send me an email", ko: "이메일 보내기", km: "ផ្ញើអ៊ីមែលមកខ្ញុំ" },
    navigate: { en: "navigate", ko: "이동", km: "រុករក" },
    select: { en: "select", ko: "선택", km: "ជ្រើសរើស" },
    close: { en: "close", ko: "닫기", km: "បិទ" },
  },
  a11y: {
    skipToContent: { en: "Skip to content", ko: "본문으로 건너뛰기", km: "ទៅកាន់ខ្លឹមសារ" },
    toggleTheme: { en: "Toggle theme", ko: "테마 전환", km: "ប្តូរផ្ទាំងពណ៌" },
    openMenu: { en: "Open navigation menu", ko: "메뉴 열기", km: "បើកម៉ឺនុយ" },
    closeMenu: { en: "Close navigation menu", ko: "메뉴 닫기", km: "បិទម៉ឺនុយ" },
    /** `{lang}` is replaced with the target language's name — see formatLang(). */
    switchLang: { en: "View in {lang}", ko: "{lang}로 보기", km: "មើលជា{lang}" },
    playMusic: { en: "Play ambient jazz", ko: "재즈 음악 재생", km: "បើកភ្លេង Jazz" },
    pauseMusic: { en: "Pause ambient jazz", ko: "재즈 음악 일시정지", km: "ផ្អាកភ្លេង Jazz" },
  },
} satisfies Record<string, Record<string, Localized | Record<string, Localized>>>;
