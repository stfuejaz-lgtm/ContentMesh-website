export const blogCategories = [
  "AI Video Production",
  "AI Filmmaking",
  "Veo",
  "Gemini",
  "YouTube Automation",
  "AI Commercials",
  "Documentary Production",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: number;
  coverImage: string;
  tags: string[];
  keywords: string[];
  /** Markdown body */
  content: string;
};
