export type CaseStudyMetric = { label: string; value: string };

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  service: string;
  serviceHref: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  heroImage: string;
  videoId: string;
  metrics: CaseStudyMetric[];
  challenge: string;
  approach: { title: string; description: string }[];
  solution: string;
  results: string;
  testimonial: { quote: string; author: string; role: string };
  publishedAt: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-documentary-production",
    title: "How an AI Documentary Drove 1.2M Views and an 18% Search Lift",
    client: "Northwind Outfitters",
    industry: "Outdoor & Adventure",
    service: "AI Documentary Production",
    serviceHref: "/ai-documentary-production",
    summary:
      "Northwind wanted a heritage brand film recreating a 1920s arctic expedition — a story impossible to shoot. We produced a cinematic AI documentary in three weeks.",
    seoTitle: "AI Documentary Production Case Study | Content Mesh Studios",
    seoDescription:
      "See how Content Mesh Studios produced an AI documentary for Northwind Outfitters that drove 1.2M views and an 18% lift in branded search in 60 days.",
    heroImage: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1600&q=80",
    videoId: "aqz-KE-bpKQ",
    metrics: [
      { label: "Views in 60 days", value: "1.2M" },
      { label: "Branded search lift", value: "+18%" },
      { label: "Production time", value: "3 weeks" },
      { label: "vs. traditional cost", value: "-68%" },
    ],
    challenge:
      "Northwind's centennial campaign hinged on a documentary about a 1920s arctic crossing. There was no surviving footage, the locations were inaccessible, and a traditional recreation shoot was quoted at six figures and six months — neither of which fit the campaign window.",
    approach: [
      {
        title: "Archival-style story development",
        description:
          "We built the narrative from historical records and shaped a three-act arc around the crossing, anchored by interviews with two modern polar experts.",
      },
      {
        title: "AI cinematography for recreations",
        description:
          "Using Veo and Kling within our pipeline, we generated period-accurate arctic recreations with consistent characters, costumes and locations across every scene.",
      },
      {
        title: "Documentary craft",
        description:
          "We layered real interviews, a custom narration and an original-style score, then color-graded for a vintage cinematic look.",
      },
    ],
    solution:
      "The result was a 14-minute flagship documentary plus a trailer and a suite of social teasers — all delivered in three weeks at roughly a third of the traditional budget. The film became the anchor asset for a full-funnel heritage campaign spanning YouTube, CTV and paid social.",
    results:
      "The documentary reached 1.2M views in its first 60 days, lifted branded search by 18%, and outperformed every prior brand asset on watch time. The savings funded an additional six-week paid distribution push.",
    testimonial: {
      quote:
        "They recreated a story we could never have filmed — and made it feel like a real documentary. The response from our customers was extraordinary.",
      author: "Dana Whitfield",
      role: "VP Marketing, Northwind Outfitters",
    },
    publishedAt: "2025-09-20",
  },
  {
    slug: "ai-product-commercial",
    title: "A 2.1x ROAS AI Commercial Shipped in 8 Days",
    client: "Lumen Skincare",
    industry: "DTC Beauty",
    service: "AI Commercial Production",
    serviceHref: "/ai-commercial-production",
    summary:
      "Lumen needed a hero commercial and a full set of paid-social variants for a product launch — on an eight-day clock. We delivered an ad set that beat their live-action benchmark.",
    seoTitle: "AI Product Commercial Case Study | Content Mesh Studios",
    seoDescription:
      "See how Content Mesh Studios produced an AI commercial for Lumen Skincare delivering 2.1x ROAS and a 34% lower CPA than the brand's previous live-action campaign.",
    heroImage: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1600&q=80",
    videoId: "ScMzIvxBSi4",
    metrics: [
      { label: "First-month ROAS", value: "2.1x" },
      { label: "CPA vs. live-action", value: "-34%" },
      { label: "Hook variants tested", value: "12" },
      { label: "Brief to launch", value: "8 days" },
    ],
    challenge:
      "Lumen's launch window was fixed and short. A traditional shoot couldn't be booked, produced and edited in time, and the brand needed enough creative variation to find a winning ad fast.",
    approach: [
      {
        title: "Hook-first strategy",
        description:
          "We mapped 12 distinct hooks across pain points, ingredients and social proof to maximize testing surface area.",
      },
      {
        title: "AI product cinematography",
        description:
          "We generated photoreal product hero shots, lifestyle scenes and impossible macro moves featuring Lumen's actual packaging.",
      },
      {
        title: "Variant factory",
        description:
          "From one master, we produced 12 hook variants and platform cutdowns for Meta, TikTok and YouTube.",
      },
    ],
    solution:
      "We delivered a polished 30-second hero commercial, six-second bumpers and a 12-variant ad set in eight days. The brand's media team launched immediately into a structured A/B test.",
    results:
      "The campaign returned 2.1x ROAS in month one with a 34% lower CPA than Lumen's previous live-action effort. Two hook variants became evergreen winners and scaled across the quarter.",
    testimonial: {
      quote:
        "We tested more creative in one week than we usually do in a quarter — and the winners crushed our old live-action ads.",
      author: "Priya Anand",
      role: "Head of Growth, Lumen Skincare",
    },
    publishedAt: "2025-10-08",
  },
  {
    slug: "youtube-growth-campaign",
    title: "0 to 47K Subscribers: A Faceless AI YouTube Engine",
    client: "FounderOS",
    industry: "B2B SaaS",
    service: "AI YouTube Video Production",
    serviceHref: "/ai-youtube-video-production",
    summary:
      "FounderOS wanted top-of-funnel awareness without putting executives on camera. We built a faceless, retention-optimized YouTube engine that became a demand channel.",
    seoTitle: "YouTube Growth Campaign Case Study | Content Mesh Studios",
    seoDescription:
      "See how Content Mesh Studios grew FounderOS from 0 to 47K YouTube subscribers in 5 months with a faceless, retention-optimized AI video production engine.",
    heroImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1600&q=80",
    videoId: "9bZkp7q19f0",
    metrics: [
      { label: "Subscribers in 5 months", value: "47K" },
      { label: "Average retention", value: "52%" },
      { label: "Inbound demos / week", value: "9" },
      { label: "Videos produced", value: "40+" },
    ],
    challenge:
      "FounderOS had a strong product but no top-of-funnel engine. Leadership didn't want to be on camera, and the team couldn't sustain consistent, high-quality video output internally.",
    approach: [
      {
        title: "Niche & packaging strategy",
        description:
          "We defined content pillars around founder operations and engineered titles and thumbnails for click-through.",
      },
      {
        title: "Retention-first scripting",
        description:
          "Every script opened with a sharp hook and was structured to flatten the retention curve.",
      },
      {
        title: "Faceless AI production at cadence",
        description:
          "We produced fully faceless videos — visuals, b-roll, motion and voiceover — at a weekly cadence with SEO packaging.",
      },
    ],
    solution:
      "We ran the channel end to end: strategy, scripting, production, packaging and upload-ready delivery. Over five months we shipped 40+ videos plus Shorts cutdowns from each.",
    results:
      "The channel grew from 0 to 47K subscribers with 52% average retention, and it now drives roughly nine inbound demo requests per week — turning YouTube into a measurable pipeline source.",
    testimonial: {
      quote:
        "They turned YouTube into a real demand channel for us — without anyone on our team ever stepping in front of a camera.",
      author: "Marcus Lee",
      role: "Co-founder, FounderOS",
    },
    publishedAt: "2025-07-29",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
