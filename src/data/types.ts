export interface ArticleItem {
  slug: string;
  title: string;
  h1: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  quickAnswer: string;
  toc: { id: string; label: string }[];
  sections: { id: string; heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
  sources: string[];
  relatedLinks: { label: string; path: string }[];
}

export interface GuideItem {
  slug: string;
  osName: string;
  title: string;
  h1: string;
  description: string;
  clients: string[];
  publishedAt: string;
  updatedAt: string;
  quickAnswer: string;
  steps: { title: string; detail: string }[];
  tips: string[];
  relatedGlossary: { label: string; path: string }[];
}

export interface GlossaryItem {
  slug: string;
  term: string;
  title: string;
  h1: string;
  description: string;
  updatedAt: string;
  shortDef: string;
  sections: { heading: string; body: string }[];
  relatedGuides: { label: string; path: string }[];
}
