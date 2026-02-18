export const siteConfig = {
  name: "홍길동",
  title: "Frontend Developer",
  email: "hello@gildong.dev",
  location: "서울, 대한민국",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  description:
    "사용자 경험에 진심인 프론트엔드 개발자입니다. 직관적이고 아름다운 웹을 만듭니다.",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const heroRoles = [
  "프론트엔드 개발자",
  "UI 엔지니어",
  "웹 퍼포먼스 전문가",
];

export const aboutDescription = `7년차 프론트엔드 개발자로, 사용자 중심의 웹 경험을 만드는 데 열정을 가지고 있습니다.

복잡한 비즈니스 요구사항을 직관적인 인터페이스로 풀어내는 것을 좋아하며, 
성능 최적화와 접근성을 항상 고려합니다. 
팀과 함께 성장하는 환경에서 최고의 결과물을 만들어냅니다.`;

export const aboutValues = [
  {
    icon: "Users" as const,
    title: "사용자 중심",
    description:
      "기술이 아닌 사용자의 관점에서 시작합니다. 직관적이고 접근 가능한 인터페이스를 설계합니다.",
  },
  {
    icon: "Code2" as const,
    title: "클린 코드",
    description:
      "읽기 쉽고 유지보수 가능한 코드를 작성합니다. 확장성과 재사용성을 항상 고려합니다.",
  },
  {
    icon: "TrendingUp" as const,
    title: "지속 성장",
    description:
      "새로운 기술과 패턴을 꾸준히 학습합니다. 팀과 함께 성장하는 것을 추구합니다.",
  },
];

export const stats = [
  { label: "경력 연수", value: 7, suffix: "년+" },
  { label: "완료 프로젝트", value: 30, suffix: "개+" },
  { label: "기술 스택", value: 15, suffix: "개+" },
];

export interface Skill {
  name: string;
  level: number;
  description: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    skills: [
      { name: "React", level: 95, description: "5년+ 실무 경험" },
      { name: "Next.js", level: 90, description: "3년+ 실무 경험" },
      { name: "TypeScript", level: 92, description: "4년+ 실무 경험" },
      { name: "JavaScript", level: 95, description: "7년+ 실무 경험" },
      { name: "Tailwind CSS", level: 88, description: "3년+ 실무 경험" },
      { name: "HTML/CSS", level: 95, description: "7년+ 실무 경험" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Node.js", level: 78, description: "4년+ 실무 경험" },
      { name: "Express", level: 75, description: "3년+ 실무 경험" },
      { name: "PostgreSQL", level: 70, description: "3년+ 실무 경험" },
      { name: "REST API", level: 85, description: "5년+ 실무 경험" },
      { name: "GraphQL", level: 65, description: "2년+ 실무 경험" },
    ],
  },
  {
    name: "DevOps & Tools",
    skills: [
      { name: "Git", level: 90, description: "7년+ 실무 경험" },
      { name: "Docker", level: 65, description: "2년+ 실무 경험" },
      { name: "AWS", level: 60, description: "2년+ 실무 경험" },
      { name: "CI/CD", level: 72, description: "3년+ 실무 경험" },
      { name: "Figma", level: 78, description: "3년+ 디자인 협업" },
    ],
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
    period: "2022.03 — 현재",
    company: "테크스타트업 Alpha",
    role: "시니어 프론트엔드 개발자",
    achievements: [
      "Next.js 기반 SaaS 플랫폼 프론트엔드 아키텍처 설계 및 개발 리드",
      "공용 디자인 시스템 구축으로 UI 개발 생산성 40% 향상",
      "Core Web Vitals 최적화 — LCP 3.2s → 1.8s 개선",
      "주니어 개발자 3명 멘토링 및 코드 리뷰 프로세스 정립",
    ],
  },
  {
    period: "2020.01 — 2022.02",
    company: "IT서비스 기업 Beta",
    role: "프론트엔드 개발자",
    achievements: [
      "React + TypeScript 기반 B2B 관리자 대시보드 신규 개발",
      "실시간 데이터 시각화 모듈 설계 및 구현 (D3.js, WebSocket)",
      "레거시 jQuery 프로젝트 → React 마이그레이션 주도",
      "E2E 테스트 도입으로 배포 안정성 대폭 향상",
    ],
  },
  {
    period: "2018.06 — 2019.12",
    company: "웹 에이전시 Gamma",
    role: "주니어 웹 개발자",
    achievements: [
      "기업 웹사이트 및 랜딩페이지 15건+ 개발·납품",
      "반응형 웹 디자인 및 크로스브라우저 호환성 확보",
      "WordPress 커스텀 테마 및 플러그인 개발",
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
  github: string;
  demo: string;
  gradient: string;
}

export const projectCategories = ["전체", "웹앱", "라이브러리", "오픈소스"];

export const projects: Project[] = [
  {
    id: 1,
    title: "커머스 플랫폼 리뉴얼",
    summary: "대규모 이커머스 플랫폼 프론트엔드 전면 재구축",
    description:
      "기존 레거시 시스템을 Next.js 기반으로 전면 재구축한 프로젝트입니다. SSR 도입으로 초기 로딩 속도를 60% 개선하고, 컴포넌트 기반 디자인 시스템을 구축하여 개발 생산성을 크게 향상시켰습니다.",
    category: "웹앱",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand"],
    role: "프론트엔드 리드",
    highlights: [
      "SSR/SSG 하이브리드 렌더링 전략 설계",
      "디자인 시스템 30+ 컴포넌트 구축",
      "Lighthouse 성능 점수 95점 달성",
      "일 평균 MAU 50만 서비스 안정 운영",
    ],
    github: "https://github.com",
    demo: "https://example.com",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    id: 2,
    title: "실시간 협업 대시보드",
    summary: "WebSocket 기반 실시간 데이터 시각화 대시보드",
    description:
      "팀 단위 실시간 협업이 가능한 대시보드를 개발했습니다. WebSocket을 활용한 실시간 데이터 동기화와 D3.js 기반 인터랙티브 차트를 구현하여 데이터 기반 의사결정을 지원합니다.",
    category: "웹앱",
    techStack: ["React", "D3.js", "WebSocket", "Node.js"],
    role: "풀스택 개발",
    highlights: [
      "실시간 데이터 동기화 (지연 < 100ms)",
      "커스텀 차트 컴포넌트 12종 개발",
      "드래그 앤 드롭 레이아웃 커스터마이징",
      "팀 내 도입 후 리포팅 시간 50% 단축",
    ],
    github: "https://github.com",
    demo: "https://example.com",
    gradient: "from-violet-500 to-purple-400",
  },
  {
    id: 3,
    title: "UI 컴포넌트 라이브러리",
    summary: "사내 공용 React 컴포넌트 라이브러리 구축",
    description:
      "팀 전체가 사용하는 공용 UI 컴포넌트 라이브러리를 설계·개발했습니다. Storybook 기반 문서화, 자동 시각적 회귀 테스트, npm 패키지 배포 파이프라인을 구축했습니다.",
    category: "라이브러리",
    techStack: ["React", "TypeScript", "Storybook", "Rollup"],
    role: "라이브러리 설계·개발",
    highlights: [
      "30+ 재사용 컴포넌트 설계 및 구현",
      "Storybook 기반 인터랙티브 문서화",
      "시각적 회귀 테스트 자동화 (Chromatic)",
      "사내 5개 프로젝트에서 활용",
    ],
    github: "https://github.com",
    demo: "https://example.com",
    gradient: "from-orange-500 to-amber-400",
  },
  {
    id: 4,
    title: "오픈소스 Form 빌더",
    summary: "JSON 스키마 기반 동적 폼 생성 라이브러리",
    description:
      "JSON 스키마만으로 복잡한 폼을 자동 생성하는 오픈소스 라이브러리입니다. 유효성 검증, 조건부 필드, 커스텀 위젯 등을 지원하며 GitHub Stars 500+를 달성했습니다.",
    category: "오픈소스",
    techStack: ["TypeScript", "React", "Zod", "npm"],
    role: "메인테이너",
    highlights: [
      "GitHub Stars 500+ 달성",
      "npm 주간 다운로드 2,000+",
      "커뮤니티 컨트리뷰터 15명+ 관리",
      "TypeScript 100% 타입 안전성",
    ],
    github: "https://github.com",
    demo: "https://example.com",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    id: 5,
    title: "포트폴리오 웹사이트",
    summary: "Next.js 기반 개인 포트폴리오 & 블로그",
    description:
      "현재 보고 계신 이 웹사이트입니다. Next.js App Router, Tailwind CSS, Framer Motion을 활용하여 성능과 디자인을 모두 잡았습니다.",
    category: "웹앱",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    role: "기획·디자인·개발",
    highlights: [
      "Lighthouse 성능 98점",
      "다크/라이트 모드 지원",
      "모바일 퍼스트 반응형 디자인",
      "Framer Motion 스크롤 애니메이션",
    ],
    github: "https://github.com",
    demo: "#",
    gradient: "from-pink-500 to-rose-400",
  },
  {
    id: 6,
    title: "마크다운 에디터",
    summary: "실시간 미리보기 지원 웹 기반 마크다운 에디터",
    description:
      "웹 기반 마크다운 에디터로, 실시간 미리보기, 신택스 하이라이팅, 이미지 드래그 앤 드롭, 내보내기 기능을 제공합니다. 오프라인에서도 작동하는 PWA로 구현했습니다.",
    category: "오픈소스",
    techStack: ["React", "CodeMirror", "Marked", "PWA"],
    role: "풀스택 개발",
    highlights: [
      "PWA 오프라인 지원",
      "실시간 마크다운 렌더링",
      "이미지 드래그 앤 드롭 업로드",
      "PDF/HTML 내보내기 기능",
    ],
    github: "https://github.com",
    demo: "https://example.com",
    gradient: "from-sky-500 to-indigo-400",
  },
];
