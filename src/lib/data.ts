export const siteConfig = {
  name: "샘 알트먼",
  nameEn: "Sam Altman",
  title: "CEO of OpenAI",
  email: "partnerships@openai.com",
  location: "San Francisco, California",
  github: "https://github.com/openai",
  linkedin: "https://linkedin.com/in/samaltman",
  twitter: "https://x.com/sama",
  description:
    "인공지능의 미래를 설계하는 비전가이자 연쇄 창업가. OpenAI를 이끌며 안전한 AGI 실현을 향해 나아가고 있습니다.",
};

export const navItems = [
  { label: "Vision", href: "#vision" },
  { label: "Track Record", href: "#track-record" },
  { label: "Journey", href: "#journey" },
  { label: "Ventures", href: "#ventures" },
  { label: "Contact", href: "#contact" },
];

export const heroRoles = [
  "OpenAI CEO",
  "AI 비전가",
  "연쇄 창업가",
  "기술 투자자",
];

export const visionDescription = `인공지능은 인류 역사상 가장 혁신적인 기술입니다. OpenAI는 안전하고 유익한 범용 인공지능(AGI)을 개발하여, 모든 인류가 그 혜택을 누릴 수 있도록 하는 것을 목표로 합니다.

우리는 이미 ChatGPT를 통해 AI가 일상과 산업을 어떻게 변화시킬 수 있는지를 증명했습니다. 이제 다음 단계로 나아갈 준비가 되어 있으며, 이 여정을 함께할 파트너를 찾고 있습니다.`;

export const visionValues = [
  {
    icon: "Brain" as const,
    title: "AGI 실현",
    description:
      "안전하고 유익한 범용 인공지능 개발을 통해 인류의 가장 큰 도전 과제를 해결합니다.",
  },
  {
    icon: "Shield" as const,
    title: "AI 안전성",
    description:
      "책임 있는 AI 개발을 최우선으로 하며, 안전성 연구에 지속적으로 투자합니다.",
  },
  {
    icon: "Globe" as const,
    title: "보편적 접근",
    description:
      "AI의 혜택이 특정 기업이나 국가가 아닌, 전 인류에게 돌아갈 수 있도록 합니다.",
  },
];

export const stats = [
  { label: "기업가치 (2025)", value: 500, suffix: "B", prefix: "$" },
  { label: "누적 투자 유치", value: 57, suffix: "B+", prefix: "$" },
  { label: "ChatGPT 주간 사용자", value: 400, suffix: "M+" },
  { label: "기업 고객", value: 2, suffix: "M+" },
];

export interface Competency {
  icon: string;
  title: string;
  description: string;
  highlights: string[];
}

export const competencies: Competency[] = [
  {
    icon: "Brain",
    title: "AI & 기술 리더십",
    description:
      "세계 최고의 AI 연구 조직을 이끌며, ChatGPT·GPT-4·DALL·E 등 혁신 제품을 연속 출시",
    highlights: [
      "ChatGPT: 역사상 가장 빠르게 성장한 소비자 앱",
      "GPT-4o: 멀티모달 AI의 새로운 기준",
      "DALL·E 3: AI 이미지 생성의 새로운 패러다임",
    ],
  },
  {
    icon: "Rocket",
    title: "스타트업 생태계",
    description:
      "Y Combinator 사장으로서 4,000+ 스타트업을 육성하고 실리콘밸리 혁신 생태계를 주도",
    highlights: [
      "Airbnb, Stripe, DoorDash 등 유니콘 다수 배출",
      "YC Continuity Fund 설립으로 후속 투자 체계 구축",
      "글로벌 스타트업 액셀러레이션 모델 혁신",
    ],
  },
  {
    icon: "TrendingUp",
    title: "전략적 투자 & 사업 개발",
    description:
      "에너지, 핀테크, 바이오 등 혁신 분야에 전략적 투자 및 포트폴리오 구축",
    highlights: [
      "Helion Energy: 상용 핵융합 에너지 선도 기업",
      "Oklo: 차세대 소형 원자로(SMR) 개발",
      "Worldcoin: AI 시대의 디지털 아이덴티티",
    ],
  },
];

export interface FundingMilestone {
  date: string;
  event: string;
  amount?: string;
  valuation?: string;
}

export const fundingMilestones: FundingMilestone[] = [
  { date: "2025.12", event: "기업가치 평가", valuation: "$500B" },
  {
    date: "2025.03",
    event: "Series F",
    amount: "$40B",
    valuation: "$300B",
  },
  {
    date: "2024.10",
    event: "Series E",
    amount: "$6.6B",
    valuation: "$157B",
  },
  {
    date: "2024.02",
    event: "기업가치 평가",
    valuation: "$86B",
  },
  {
    date: "2023.01",
    event: "Microsoft 전략 투자",
    amount: "$10B",
    valuation: "$29B",
  },
  {
    date: "2021",
    event: "Series C",
    amount: "$2B",
  },
];

export interface Experience {
  period: string;
  company: string;
  role: string;
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    period: "2019 — 현재",
    company: "OpenAI",
    role: "CEO (최고경영자)",
    achievements: [
      "ChatGPT 출시 — 2개월 만에 1억 사용자 돌파, 역사상 가장 빠른 소비자 앱 성장",
      "기업가치 $500B 달성, 누적 $57B+ 투자 유치 주도",
      "GPT-4, GPT-4o, o1, o3, DALL·E 3 등 혁신 제품 연속 출시",
      "Microsoft와 $13B 규모 전략적 파트너십 체결",
      "2023년 이사회 위기를 5일 만에 극복, 조직 안정화 및 성장 가속",
    ],
  },
  {
    period: "2014 — 2019",
    company: "Y Combinator",
    role: "사장 (President)",
    achievements: [
      "세계 최대 스타트업 액셀러레이터 총괄 경영",
      "배치당 투자 기업 수 및 투자 규모 대폭 확대",
      "Airbnb, Stripe, DoorDash 등 유니콘 기업 다수 배출 지원",
      "YC Continuity Fund 설립으로 성장 단계 후속 투자 체계 구축",
    ],
  },
  {
    period: "2011 — 2014",
    company: "Y Combinator",
    role: "파트너 (Partner)",
    achievements: [
      "초기 단계 스타트업 멘토링 및 투자 심사 참여",
      "스타트업 성장 전략 자문 및 실리콘밸리 네트워크 연결",
      "YC 프로그램 구조 개선 및 글로벌 확장 기여",
    ],
  },
  {
    period: "2005 — 2012",
    company: "Loopt",
    role: "공동 창업자 & CEO",
    achievements: [
      "스탠포드 중퇴 후 위치 기반 소셜 네트워킹 앱 창업 (Y Combinator 1기)",
      "$30M+ 벤처캐피탈 투자 유치",
      "Green Dot Corporation에 $43.4M에 인수 합병 성사",
    ],
  },
];

export interface Project {
  id: number;
  title: string;
  summary: string;
  description: string;
  category: string;
  techStack: string[];
  role: string;
  highlights: string[];
  website: string;
  demo: string;
  gradient: string;
}

export const projectCategories = ["전체", "AI", "에너지", "기타"];

export const projects: Project[] = [
  {
    id: 1,
    title: "OpenAI / ChatGPT",
    summary: "세계 최고의 AI 연구 기업 및 역사상 가장 빠르게 성장한 AI 서비스",
    description:
      "OpenAI는 안전하고 유익한 AGI 개발을 목표로 하는 AI 연구 기업입니다. 대표 제품 ChatGPT는 출시 2개월 만에 1억 사용자를 돌파하며 AI 산업의 새로운 장을 열었습니다. GPT-4, DALL·E, Whisper, Codex 등 다양한 AI 모델을 개발·배포하고 있습니다.",
    category: "AI",
    techStack: ["GPT-4o", "DALL·E 3", "Whisper", "Codex"],
    role: "CEO & 공동 창업자",
    highlights: [
      "기업가치 $500B — 세계 최고 가치 스타트업",
      "ChatGPT 주간 활성 사용자 4억 명+",
      "Microsoft와 $13B 전략적 파트너십",
      "Fortune 500 기업 92%+ OpenAI 제품 사용",
    ],
    website: "https://openai.com",
    demo: "https://chat.openai.com",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    id: 2,
    title: "GPT & AI 모델 플랫폼",
    summary: "개발자와 기업을 위한 세계 최고 성능의 AI API 플랫폼",
    description:
      "GPT-4o, o1, o3 등 최첨단 대규모 언어모델과 DALL·E, Whisper 등 멀티모달 AI를 API로 제공합니다. 전 세계 200만+ 기업 고객이 OpenAI API를 활용하여 AI 기반 서비스를 구축하고 있습니다.",
    category: "AI",
    techStack: ["LLM", "멀티모달 AI", "API 플랫폼", "엔터프라이즈"],
    role: "CEO",
    highlights: [
      "200만+ 기업 고객 활용",
      "분당 10억+ 토큰 처리",
      "연 매출 $100B+ 전망 (2026)",
      "GPT Store: AI 앱 생태계 구축",
    ],
    website: "https://platform.openai.com",
    demo: "https://platform.openai.com",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    id: 3,
    title: "Helion Energy",
    summary: "세계 최초 상용 핵융합 발전을 목표로 하는 클린에너지 기업",
    description:
      "Helion Energy는 상용 핵융합 발전소 건설을 목표로 하는 차세대 에너지 기업입니다. 무한하고 깨끗한 에너지원인 핵융합을 현실로 만들어, 기후 변화 대응과 AI 인프라의 에너지 수요에 대응합니다.",
    category: "에너지",
    techStack: ["핵융합", "플라즈마 물리", "전력 시스템", "클린에너지"],
    role: "이사회 의장 (전)",
    highlights: [
      "Microsoft와 세계 최초 핵융합 전력 구매 계약",
      "$5B+ 투자 유치",
      "2028년 상용 발전 목표",
      "AI 데이터센터 전력 공급 계획",
    ],
    website: "https://www.helionenergy.com",
    demo: "https://www.helionenergy.com",
    gradient: "from-cyan-500 to-sky-400",
  },
  {
    id: 4,
    title: "Worldcoin (World)",
    summary: "AI 시대의 글로벌 디지털 아이덴티티 및 금융 네트워크",
    description:
      "Worldcoin은 홍채 인식 기반의 디지털 아이덴티티 시스템과 글로벌 금융 네트워크를 구축하는 프로젝트입니다. AI가 보편화되는 시대에 인간 고유성을 증명하고 경제적 기회를 공평하게 제공합니다.",
    category: "기타",
    techStack: ["블록체인", "생체인증", "분산 시스템", "암호화폐"],
    role: "공동 창업자",
    highlights: [
      "전 세계 수백만 명 Orb 인증 완료",
      "AI 시대의 인간 고유성 증명 (Proof of Personhood)",
      "글로벌 UBI(보편적 기본소득) 실험",
      "다수 국가에서 서비스 운영 중",
    ],
    website: "https://world.org",
    demo: "https://world.org",
    gradient: "from-violet-500 to-purple-400",
  },
  {
    id: 5,
    title: "Oklo",
    summary: "차세대 소형 모듈러 원자로(SMR) 클린에너지 기업",
    description:
      "Oklo는 소형 고속 핵분열 원자로를 개발하는 클린에너지 기업입니다. 안전하고 경제적인 원자력 에너지로 AI 데이터센터와 지역 사회에 안정적인 무탄소 전력을 공급합니다. NYSE에 상장되었습니다.",
    category: "에너지",
    techStack: ["핵분열", "SMR", "클린에너지", "전력 인프라"],
    role: "이사회 의장 (전)",
    highlights: [
      "NYSE 상장 (SPAC 합병)",
      "미 에너지부 연료 재활용 승인 획득",
      "AI 데이터센터 전력 공급 계약 확보",
      "2026년 첫 상용 원자로 가동 목표",
    ],
    website: "https://oklo.com",
    demo: "https://oklo.com",
    gradient: "from-rose-500 to-pink-400",
  },
  {
    id: 6,
    title: "Loopt",
    summary: "Y Combinator 1기 기업, 모바일 위치 기반 소셜 네트워킹의 선구자",
    description:
      "2005년 스탠포드 중퇴 후 공동 창업한 최초의 위치 기반 소셜 네트워킹 앱입니다. GPS를 활용한 모바일 소셜 서비스의 선구자로, $30M+ 투자를 유치하고 2012년 Green Dot Corporation에 $43.4M에 인수되었습니다.",
    category: "기타",
    techStack: ["모바일", "GPS", "소셜 네트워크", "위치 서비스"],
    role: "공동 창업자 & CEO",
    highlights: [
      "$30M+ 벤처캐피탈 투자 유치",
      "Y Combinator 최초 배치 기업",
      "모바일 위치 기반 서비스의 선구자",
      "Green Dot Corporation에 $43.4M에 인수",
    ],
    website: "#",
    demo: "#",
    gradient: "from-amber-500 to-orange-400",
  },
];
