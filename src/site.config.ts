// Edit this file to re-label the entire site. Header, Footer, the homepage
// and SEO defaults all read from here instead of hardcoding copy.
export const SITE = {
  // Production URL, no trailing slash. This is the only place the domain is set:
  // canonical and Open Graph URLs, the sitemap and robots.txt all derive from it.
  // TODO: temporary value, replace it with the real domain before deploying.
  url: 'https://quocthaj.vercel.app',
  name: 'Trương Công Quốc Thái',
  role: 'AI Engineer',
  email: 'truongthai.it@gmail.com',
  tagline: 'AI Engineer chuyên về LLM Agents & RAG systems.',
  description:
    'Portfolio của Trương Công Quốc Thái — AI Engineer chuyên về LLM Agents và hệ thống Retrieval-Augmented Generation (RAG).',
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
  { label: 'Contact', href: '/#contact' },
] as const;