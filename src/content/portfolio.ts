export type PortfolioProject = {
  slug: string;
  title: string;
  industry: string;
  objective: string;
  workflow: string;
  result: string;
  category:
    | "Documentary"
    | "Commercial"
    | "YouTube"
    | "Explainer"
    | "Social Media";
  // YouTube video id used for the preview thumbnail / embed.
  videoId: string;
  thumbnail: string;
  tags: string[];
  uploadDate: string;
};

export const portfolio: PortfolioProject[] = [
  {
    slug: "northwind-documentary",
    title: "Northwind: The Last Crossing",
    industry: "Outdoor & Adventure Brand",
    objective:
      "Launch a flagship brand documentary recreating a historic 1920s arctic expedition to anchor a heritage marketing campaign.",
    workflow:
      "Story development → AI cinematography (Veo + Kling) for arctic recreations → real expert interviews → documentary edit, narration and original score.",
    result:
      "1.2M views in 60 days, 18% lift in branded search, and the centerpiece of a full-funnel heritage campaign — produced in 3 weeks.",
    category: "Documentary",
    videoId: "aqz-KE-bpKQ",
    thumbnail: "https://img.youtube.com/vi/aqz-KE-bpKQ/maxresdefault.jpg",
    tags: ["Brand Film", "AI Recreations", "Cinematic"],
    uploadDate: "2025-09-12",
  },
  {
    slug: "lumen-commercial",
    title: "Lumen Skincare — \"Glow Engineered\"",
    industry: "DTC Beauty",
    objective:
      "Produce a hero commercial and paid-social variants for a product launch with a tight 8-day deadline.",
    workflow:
      "Hook strategy → multi-concept scripting → AI product cinematography → 12 A/B hook variants and platform cutdowns.",
    result:
      "2.1x ROAS in the first month and a 34% lower CPA than the brand's previous live-action campaign.",
    category: "Commercial",
    videoId: "ScMzIvxBSi4",
    thumbnail: "https://img.youtube.com/vi/ScMzIvxBSi4/maxresdefault.jpg",
    tags: ["Paid Social", "Product Film", "A/B Variants"],
    uploadDate: "2025-10-02",
  },
  {
    slug: "founderos-youtube",
    title: "FounderOS Channel Engine",
    industry: "B2B SaaS",
    objective:
      "Build a faceless, retention-optimized YouTube channel to grow top-of-funnel awareness for a startup operating system.",
    workflow:
      "Content strategy → batch scripting → AI b-roll and motion → packaging with thumbnails, chapters and SEO metadata.",
    result:
      "0 to 47K subscribers in 5 months, averaging 52% retention and 9 inbound demo requests per week.",
    category: "YouTube",
    videoId: "9bZkp7q19f0",
    thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/maxresdefault.jpg",
    tags: ["Faceless Channel", "Retention", "SEO"],
    uploadDate: "2025-07-21",
  },
  {
    slug: "pulse-app-ad",
    title: "Pulse — App Launch Explainer",
    industry: "Health & Fitness App",
    objective:
      "Explain a complex AI fitness app in under 90 seconds for the App Store, landing page and paid ads.",
    workflow:
      "Message strategy → script & storyboard → AI animation with real UI integration → VO, sound design and cutdowns.",
    result:
      "62% increase in landing-page conversion and a 28% lift in App Store install rate.",
    category: "Explainer",
    videoId: "ktvTqknDobU",
    thumbnail: "https://img.youtube.com/vi/ktvTqknDobU/maxresdefault.jpg",
    tags: ["SaaS Explainer", "UI Integration", "Conversion"],
    uploadDate: "2025-08-15",
  },
  {
    slug: "harvest-doc",
    title: "Harvest — A Food Systems Story",
    industry: "AgTech Nonprofit",
    objective:
      "Create a mini-documentary on regenerative farming for fundraising and awareness across web and social.",
    workflow:
      "Story arc design → AI recreations of farm ecosystems → field interviews → documentary edit with teasers.",
    result:
      "Drove a 41% increase in donation page visits and was selected for two impact film showcases.",
    category: "Documentary",
    videoId: "L_jWHffIx5E",
    thumbnail: "https://img.youtube.com/vi/L_jWHffIx5E/maxresdefault.jpg",
    tags: ["Impact Film", "Nonprofit", "Fundraising"],
    uploadDate: "2025-05-30",
  },
  {
    slug: "vantage-social",
    title: "Vantage — Always-On Social Engine",
    industry: "Fintech",
    objective:
      "Produce a high-volume short-form content engine to sustain daily posting across TikTok, Reels and Shorts.",
    workflow:
      "Hook bank + content calendar → batch scripting → AI production → captioned, platform-native delivery.",
    result:
      "Shipped 60 clips per month, growing combined social following by 280% in one quarter.",
    category: "Social Media",
    videoId: "fJ9rUzIMcZQ",
    thumbnail: "https://img.youtube.com/vi/fJ9rUzIMcZQ/maxresdefault.jpg",
    tags: ["Short-Form", "High Volume", "Multi-Platform"],
    uploadDate: "2025-11-04",
  },
];

export function getProject(slug: string): PortfolioProject | undefined {
  return portfolio.find((p) => p.slug === slug);
}

export function getProjects(slugs: string[]): PortfolioProject[] {
  return slugs
    .map((slug) => getProject(slug))
    .filter((p): p is PortfolioProject => Boolean(p));
}

export const portfolioCategories = [
  "All",
  "Documentary",
  "Commercial",
  "YouTube",
  "Explainer",
  "Social Media",
] as const;
