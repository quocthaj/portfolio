// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  name: 'Trương Công Quốc Thái',
  role: 'AI Full-Stack Engineer',
  email: 'truongthai.it@gmail.com',
  tagline: 'AI Full-Stack Engineer chuyên về LLM Agents & RAG systems.',
  description:
    'Portfolio của Trương Công Quốc Thái — AI Full-Stack Engineer chuyên về LLM Agents và hệ thống Retrieval-Augmented Generation (RAG).',
  status: 'Đang tìm kiếm cơ hội việc làm tại TP. Hồ Chí Minh',
  social: [
    { label: 'GitHub', href: 'https://github.com/quocthaj' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/truongcongquocthai-it/' },
  ],
  locale: 'en',
} as const;

export const NAV_LINKS = [
  { label: 'Project', href: '/project' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
] as const;