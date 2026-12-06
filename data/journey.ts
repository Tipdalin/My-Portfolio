import type { JourneyCard } from "@/types/content";

/** Development journey content — honest, junior-level framing. Edit freely. */
export const journeyCards: JourneyCard[] = [
  {
    id: "learning",
    icon: "sprout",
    title: { en: "What I'm learning now", ko: "지금 배우는 것", km: "អ្វីដែលខ្ញុំកំពុងសិក្សា" },
    items: [
      {
        en: "Kubernetes operations beyond the basics",
        ko: "기초를 넘어선 쿠버네티스 운영",
        km: "ប្រតិបត្តិការ Kubernetes លើសពីមូលដ្ឋាន",
      },
      {
        en: "Infrastructure as Code with Terraform",
        ko: "Terraform을 활용한 코드형 인프라",
        km: "Infrastructure as Code ជាមួយ Terraform",
      },
      {
        en: "Monitoring with Prometheus & Grafana",
        ko: "Prometheus & Grafana 모니터링",
        km: "ការតាមដានជាមួយ Prometheus និង Grafana",
      },
      {
        en: "Korean language (TOPIK study)",
        ko: "한국어 (TOPIK 공부)",
        km: "ភាសាកូរ៉េ (សិក្សា TOPIK)",
      },
    ],
  },
  {
    id: "approach",
    icon: "compass",
    title: { en: "How I work", ko: "일하는 방식", km: "របៀបដែលខ្ញុំធ្វើការ" },
    items: [
      {
        en: "Build small, working versions first",
        ko: "작게, 동작하는 버전부터 만들기",
        km: "បង្កើតកំណែតូចដែលដំណើរការបានជាមុន",
      },
      {
        en: "Read docs before reaching for answers",
        ko: "답을 찾기 전에 공식 문서 먼저 읽기",
        km: "អានឯកសារជាមុន មុននឹងទៅរកចម្លើយ",
      },
      {
        en: "Automate anything I repeat twice",
        ko: "두 번 반복하는 일은 자동화하기",
        km: "ធ្វើស្វ័យប្រវត្តិកម្មលើអ្វីដែលខ្ញុំធ្វើម្តងទៀត",
      },
      {
        en: "Write down what breaks and why",
        ko: "무엇이 왜 고장났는지 기록하기",
        km: "កត់ត្រាថាអ្វីខូច និងហេតុអ្វី",
      },
    ],
  },
  {
    id: "exploring",
    icon: "telescope",
    title: { en: "Exploring next", ko: "다음 탐구 주제", km: "អ្វីដែលនឹងស្វែងយល់បន្ត" },
    items: [
      {
        en: "AWS cloud services & certification",
        ko: "AWS 클라우드 서비스 & 자격증",
        km: "សេវា Cloud របស់ AWS និងសញ្ញាបត្របញ្ជាក់",
      },
      {
        en: "GitHub Actions for lighter CI",
        ko: "가벼운 CI를 위한 GitHub Actions",
        km: "GitHub Actions សម្រាប់ CI ស្រាលជាង",
      },
      {
        en: "Service meshes & cloud networking",
        ko: "서비스 메시 & 클라우드 네트워킹",
        km: "Service mesh និងបណ្តាញ Cloud",
      },
      {
        en: "Design systems & motion design",
        ko: "디자인 시스템 & 모션 디자인",
        km: "ប្រព័ន្ធរចនា និងការរចនាចលនា",
      },
    ],
  },
  {
    id: "goals",
    icon: "target",
    title: { en: "Career goals", ko: "커리어 목표", km: "គោលដៅអាជីព" },
    items: [
      {
        en: "Join a team where juniors ship real work",
        ko: "주니어도 실무를 배포하는 팀에 합류하기",
        km: "ចូលរួមក្រុមដែលអ្នកកម្រិតដំបូងបានដាក់ការងារពិតឱ្យប្រើ",
      },
      {
        en: "Grow into a platform / SRE engineer",
        ko: "플랫폼 / SRE 엔지니어로 성장하기",
        km: "រីកចម្រើនទៅជាវិស្វករ platform / SRE",
      },
      {
        en: "Contribute to open-source infra tools",
        ko: "오픈소스 인프라 도구에 기여하기",
        km: "រួមចំណែកលើឧបករណ៍ហេដ្ឋារចនាសម្ព័ន្ធ open-source",
      },
      {
        en: "Work across Korean & English teams",
        ko: "한국어와 영어를 쓰는 팀에서 일하기",
        km: "ធ្វើការជាមួយក្រុមដែលប្រើភាសាកូរ៉េ និងអង់គ្លេស",
      },
    ],
  },
];
