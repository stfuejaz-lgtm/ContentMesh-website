import type { LucideIcon } from "lucide-react";
import {
  Film,
  Clapperboard,
  Megaphone,
  Youtube,
  Lightbulb,
  Share2,
} from "lucide-react";

export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  icon: LucideIcon;
  name: string;
  shortName: string;
  hero: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  benefits: { title: string; description: string }[];
  process: { title: string; description: string }[];
  deliverables: string[];
  portfolioSlugs: string[];
  faqs: ServiceFaq[];
  cta: { headline: string; subline: string };
};

export const services: Service[] = [
  {
    slug: "ai-video-production-agency",
    icon: Film,
    name: "AI Video Production Agency",
    shortName: "Full-Service Production",
    hero: "Your end-to-end AI video production partner",
    summary:
      "From concept to final cut, we run complete AI filmmaking workflows that produce broadcast-quality video at a fraction of traditional cost and timeline.",
    seoTitle: "AI Video Production Agency | Content Mesh Studios",
    seoDescription:
      "Content Mesh Studios is a full-service AI video production agency creating documentaries, commercials, YouTube content and social videos with cutting-edge AI filmmaking workflows. Book a discovery call.",
    keywords: [
      "AI Video Production Agency",
      "AI Video Production Company",
      "AI Video Creation Services",
      "AI Content Production",
      "AI Filmmaking",
    ],
    benefits: [
      {
        title: "10x faster turnaround",
        description:
          "AI-native pipelines compress months of pre-production, shooting and editing into days — without sacrificing cinematic quality.",
      },
      {
        title: "Up to 70% lower cost",
        description:
          "No location fees, crews or reshoots. We reinvest those savings into more creative iterations and higher output volume.",
      },
      {
        title: "Unlimited creative range",
        description:
          "Any location, era, style or scenario is on the table. If you can describe it, our AI filmmaking team can produce it.",
      },
      {
        title: "Conversion-focused storytelling",
        description:
          "Every frame is built around a marketing objective — awareness, leads, or sales — not just visual polish.",
      },
    ],
    process: [
      {
        title: "Discovery & Strategy",
        description:
          "We map your goals, audience and brand voice, then define the formats and distribution channels that will move your metrics.",
      },
      {
        title: "Creative & Scriptwriting",
        description:
          "Our team writes scripts, storyboards and shot lists engineered for retention and conversion.",
      },
      {
        title: "AI Production",
        description:
          "We generate footage with Veo, Runway, Kling and our proprietary pipeline, then direct it scene by scene for consistency.",
      },
      {
        title: "Edit, Sound & Delivery",
        description:
          "Professional editing, AI voice, licensed music and color grading — delivered in every aspect ratio you need.",
      },
    ],
    deliverables: [
      "Full creative strategy & content roadmap",
      "Scripts, storyboards and shot lists",
      "Master video in 4K",
      "Platform cutdowns (16:9, 9:16, 1:1)",
      "AI voiceover & licensed soundtrack",
      "Captions, thumbnails and metadata",
    ],
    portfolioSlugs: ["northwind-documentary", "lumen-commercial", "founderos-youtube"],
    faqs: [
      {
        question: "What is an AI video production agency?",
        answer:
          "An AI video production agency uses generative AI tools and filmmaking workflows to produce professional video — documentaries, commercials, explainers and social content — far faster and more affordably than traditional crews, while keeping creative direction in expert human hands.",
      },
      {
        question: "Is the quality good enough for brands?",
        answer:
          "Yes. We combine the latest generative video models with professional editing, sound design and color grading. Our work runs on broadcast, paid social, YouTube and connected TV for funded startups and established brands.",
      },
      {
        question: "How long does a project take?",
        answer:
          "Most projects ship in 1–3 weeks depending on length and complexity. Short-form social packages can be delivered in days.",
      },
      {
        question: "Do you handle scripting and strategy too?",
        answer:
          "Absolutely. We're a full-service agency — strategy, scripting, production, editing and distribution-ready delivery are all included.",
      },
    ],
    cta: {
      headline: "Ready to produce video at the speed of AI?",
      subline:
        "Book a free discovery call and we'll map a production plan tailored to your goals.",
    },
  },
  {
    slug: "ai-documentary-production",
    icon: Clapperboard,
    name: "AI Documentary Production",
    shortName: "Documentaries",
    hero: "Cinematic documentaries, produced with AI",
    summary:
      "Tell true stories with the depth of a feature documentary and the speed of an AI pipeline — perfect for brand films, founder stories and mission-driven content.",
    seoTitle: "AI Documentary Production Services | Content Mesh Studios",
    seoDescription:
      "AI documentary production for brands, founders and nonprofits. Content Mesh Studios produces cinematic, story-driven documentaries using advanced AI filmmaking workflows. Get a quote.",
    keywords: [
      "AI Documentary Production",
      "AI documentary maker",
      "AI brand film",
      "AI filmmaking",
    ],
    benefits: [
      {
        title: "Feature-grade storytelling",
        description:
          "Narrative structure, archival-style recreations and emotional arcs that hold attention from first frame to last.",
      },
      {
        title: "Recreate the unfilmable",
        description:
          "Historical eras, impossible locations and reenactments rendered photorealistically without a single location scout.",
      },
      {
        title: "Faster than traditional docs",
        description:
          "What used to take 6–12 months of shooting and editing now ships in weeks.",
      },
      {
        title: "Built for distribution",
        description:
          "Festival cut, web cut, trailer and social teasers delivered together.",
      },
    ],
    process: [
      {
        title: "Story development",
        description:
          "We shape the narrative, interview structure and visual treatment with you.",
      },
      {
        title: "Scripting & storyboarding",
        description:
          "Beat-by-beat scripting and previsualization so every scene earns its place.",
      },
      {
        title: "AI cinematography",
        description:
          "We generate b-roll, recreations and establishing shots with consistent characters and locations.",
      },
      {
        title: "Edit & score",
        description:
          "Documentary-grade editing, narration, original-style score and color grade.",
      },
    ],
    deliverables: [
      "Full documentary master (up to 30+ min)",
      "Trailer & teaser cuts",
      "Social media clips",
      "AI narration or human VO",
      "Original-style musical score",
      "Subtitle & caption files",
    ],
    portfolioSlugs: ["northwind-documentary", "harvest-doc", "founderos-youtube"],
    faqs: [
      {
        question: "Can AI really produce a documentary?",
        answer:
          "Yes. We use AI to generate recreations, b-roll and establishing footage, then combine it with real interviews, archival assets and professional editing to produce documentaries that feel authentic and cinematic.",
      },
      {
        question: "What kinds of documentaries do you make?",
        answer:
          "Brand films, founder and origin stories, mission and impact documentaries, historical pieces, and educational long-form. If it has a story, we can tell it.",
      },
      {
        question: "How long can the documentary be?",
        answer:
          "From 3-minute brand films to 30+ minute features. We'll recommend a length based on your story and distribution channel.",
      },
      {
        question: "Can you match a specific visual style?",
        answer:
          "Yes — we can emulate film stocks, eras, color palettes and camera styles to match your creative direction.",
      },
    ],
    cta: {
      headline: "Tell your story like a feature film",
      subline: "Book a discovery call and we'll outline your documentary in days, not months.",
    },
  },
  {
    slug: "ai-commercial-production",
    icon: Megaphone,
    name: "AI Commercial Production",
    shortName: "Commercials",
    hero: "Scroll-stopping commercials, made with AI",
    summary:
      "High-production-value commercials and product films engineered for paid media performance — without studio budgets or shoot logistics.",
    seoTitle: "AI Commercial Production | Content Mesh Studios",
    seoDescription:
      "AI commercial production for products, apps and brands. Content Mesh Studios creates conversion-focused commercials with AI filmmaking workflows for paid social, YouTube and CTV.",
    keywords: [
      "AI Commercial Production",
      "AI product commercial",
      "AI ad creative",
      "AI Video Marketing",
    ],
    benefits: [
      {
        title: "Performance-first creative",
        description:
          "Hooks, pacing and CTAs built around ROAS — not just brand aesthetics.",
      },
      {
        title: "Endless variations",
        description:
          "Test dozens of hooks, scenes and edits to find your winning ad without new shoots.",
      },
      {
        title: "Premium product visuals",
        description:
          "Photoreal product hero shots, lifestyle scenes and impossible camera moves on demand.",
      },
      {
        title: "Ship in days",
        description:
          "Go from brief to launch-ready ad set in under a week.",
      },
    ],
    process: [
      {
        title: "Offer & hook strategy",
        description: "We define the angles and hooks most likely to convert your audience.",
      },
      {
        title: "Concepting & scripting",
        description: "Multiple ad concepts scripted for 6, 15 and 30-second formats.",
      },
      {
        title: "AI production",
        description: "We generate every scene, product shot and transition with creative direction.",
      },
      {
        title: "Edit & variant delivery",
        description: "Master ad plus platform variants and A/B hook versions ready to launch.",
      },
    ],
    deliverables: [
      "Hero commercial (15s / 30s)",
      "6-second bumpers",
      "Vertical & square cutdowns",
      "Multiple A/B hook variations",
      "AI voiceover & sound design",
      "Ad-ready exports for Meta, TikTok, YouTube",
    ],
    portfolioSlugs: ["lumen-commercial", "pulse-app-ad", "northwind-documentary"],
    faqs: [
      {
        question: "Can AI commercials run as paid ads?",
        answer:
          "Yes. Our commercials are produced for paid social, YouTube and connected TV, exported in every required spec and aspect ratio, and built around proven direct-response structures.",
      },
      {
        question: "How many ad variations do I get?",
        answer:
          "Most packages include a hero commercial plus several hook and format variations so you can A/B test and scale the winner.",
      },
      {
        question: "Can you feature my actual product?",
        answer:
          "Yes. We integrate your product, packaging, app UI or brand assets into AI-generated scenes for a seamless, photoreal result.",
      },
      {
        question: "What's the turnaround for a commercial?",
        answer:
          "Typically 3–7 business days from approved script to delivered ad set.",
      },
    ],
    cta: {
      headline: "Launch commercials that convert",
      subline: "Book a call and get a custom ad concept built for your offer.",
    },
  },
  {
    slug: "ai-youtube-video-production",
    icon: Youtube,
    name: "AI YouTube Video Production",
    shortName: "YouTube",
    hero: "Grow on YouTube with AI-produced video",
    summary:
      "Consistent, retention-optimized YouTube videos and faceless channel content produced at scale to grow your audience and authority.",
    seoTitle: "AI YouTube Video Production | Content Mesh Studios",
    seoDescription:
      "AI YouTube video production and faceless channel content. Content Mesh Studios produces retention-optimized, SEO-driven YouTube videos at scale with AI filmmaking workflows.",
    keywords: [
      "AI YouTube Video Production",
      "YouTube automation",
      "faceless YouTube channel",
      "AI Content Production",
    ],
    benefits: [
      {
        title: "Retention-engineered",
        description: "Scripts and edits structured around audience retention and watch time.",
      },
      {
        title: "Publish consistently",
        description: "Scale to weekly or daily output without burning out your team.",
      },
      {
        title: "Faceless or branded",
        description: "Run fully faceless channels or weave in your brand and on-camera talent.",
      },
      {
        title: "SEO from the start",
        description: "Titles, thumbnails, chapters and descriptions optimized for discovery.",
      },
    ],
    process: [
      {
        title: "Channel & content strategy",
        description: "We define your niche, content pillars and packaging strategy.",
      },
      {
        title: "Scriptwriting",
        description: "Hook-driven scripts optimized for the first 30 seconds and beyond.",
      },
      {
        title: "AI production & editing",
        description: "Visuals, b-roll, motion and pacing assembled for maximum retention.",
      },
      {
        title: "Packaging & upload-ready delivery",
        description: "Thumbnails, titles, chapters and metadata included with every video.",
      },
    ],
    deliverables: [
      "Fully edited YouTube video",
      "Click-optimized thumbnail",
      "Title & description options",
      "Chapters & timestamps",
      "Shorts cutdowns",
      "Upload-ready metadata",
    ],
    portfolioSlugs: ["founderos-youtube", "harvest-doc", "pulse-app-ad"],
    faqs: [
      {
        question: "Can you run a faceless YouTube channel for me?",
        answer:
          "Yes. We produce fully faceless, retention-optimized videos end to end — script, visuals, voiceover, editing and packaging — so you can grow a channel without ever being on camera.",
      },
      {
        question: "How many videos can you produce per month?",
        answer:
          "From 4 to 30+ videos per month depending on length and format. We scale production to match your publishing cadence.",
      },
      {
        question: "Do you optimize for the algorithm?",
        answer:
          "Every video is built around hooks, retention curves and SEO-friendly packaging — the signals that drive YouTube reach.",
      },
      {
        question: "Can you match my existing channel style?",
        answer:
          "Yes. We adapt to your tone, pacing, graphics and brand so new videos feel native to your channel.",
      },
    ],
    cta: {
      headline: "Scale your channel with AI video",
      subline: "Book a call and we'll design a content engine for your YouTube growth.",
    },
  },
  {
    slug: "ai-explainer-video-production",
    icon: Lightbulb,
    name: "AI Explainer Video Production",
    shortName: "Explainers",
    hero: "Explainer videos that make complex simple",
    summary:
      "Animated and live-action-style explainer videos that turn complicated products and ideas into clear, persuasive stories.",
    seoTitle: "AI Explainer Video Production | Content Mesh Studios",
    seoDescription:
      "AI explainer video production for SaaS, startups and educators. Content Mesh Studios turns complex products into clear, conversion-focused explainer videos with AI workflows.",
    keywords: [
      "AI Explainer Video Production",
      "explainer video agency",
      "SaaS explainer video",
      "AI Content Production",
    ],
    benefits: [
      {
        title: "Clarity that converts",
        description: "We distill complex products into a story your customers instantly understand.",
      },
      {
        title: "Any visual style",
        description: "Motion graphics, 3D, live-action-style or mixed — matched to your brand.",
      },
      {
        title: "Product-accurate",
        description: "We integrate your real UI, features and use cases for authenticity.",
      },
      {
        title: "Versatile usage",
        description: "Perfect for landing pages, demos, onboarding, sales decks and ads.",
      },
    ],
    process: [
      {
        title: "Message strategy",
        description: "We pinpoint the core value prop and the single idea your video must land.",
      },
      {
        title: "Script & storyboard",
        description: "A tight, benefit-led script and visual storyboard built for comprehension.",
      },
      {
        title: "AI production & animation",
        description: "We produce the visuals, motion and product integrations.",
      },
      {
        title: "VO, sound & delivery",
        description: "Professional voiceover, sound design and final delivery in all formats.",
      },
    ],
    deliverables: [
      "60–120 second explainer master",
      "Landing-page optimized cut",
      "Social & ad cutdowns",
      "AI or human voiceover",
      "Animated product/UI integrations",
      "Captions & localization-ready files",
    ],
    portfolioSlugs: ["pulse-app-ad", "lumen-commercial", "founderos-youtube"],
    faqs: [
      {
        question: "What makes a great explainer video?",
        answer:
          "A single clear message, a tight script, and visuals that show — not just tell. We engineer all three around your conversion goal, whether that's signups, demos or sales.",
      },
      {
        question: "Can you show my actual software?",
        answer:
          "Yes. We integrate real screen recordings, UI and product flows alongside AI-generated visuals for an accurate, polished result.",
      },
      {
        question: "How long should an explainer be?",
        answer:
          "Most high-performing explainers land between 60 and 120 seconds. We'll recommend a length based on your audience and placement.",
      },
      {
        question: "What styles can you produce?",
        answer:
          "Motion graphics, 3D, cinematic live-action-style, character animation or a hybrid — all matched to your brand system.",
      },
    ],
    cta: {
      headline: "Make your product impossible to misunderstand",
      subline: "Book a call and we'll script an explainer that sells.",
    },
  },
  {
    slug: "ai-social-media-video-production",
    icon: Share2,
    name: "AI Social Media Video Production",
    shortName: "Social Media",
    hero: "Short-form social video that performs",
    summary:
      "Thumb-stopping vertical video for TikTok, Reels, Shorts and beyond — produced at the volume modern social demands.",
    seoTitle: "AI Social Media Video Production | Content Mesh Studios",
    seoDescription:
      "AI social media video production for TikTok, Reels and Shorts. Content Mesh Studios produces scroll-stopping short-form video at scale with AI filmmaking workflows.",
    keywords: [
      "AI Social Media Video Production",
      "short form video agency",
      "TikTok video production",
      "AI Video Marketing",
    ],
    benefits: [
      {
        title: "Built for the feed",
        description: "Native vertical formatting, fast hooks and trends that earn the scroll-stop.",
      },
      {
        title: "Volume at speed",
        description: "Dozens of clips per month so you never run out of content.",
      },
      {
        title: "On-brand consistency",
        description: "A repeatable visual system that keeps every post unmistakably you.",
      },
      {
        title: "Designed to be shared",
        description: "Hooks, captions and pacing tuned for saves, shares and reach.",
      },
    ],
    process: [
      {
        title: "Content strategy & hooks",
        description: "We build a hook bank and content calendar tailored to your audience.",
      },
      {
        title: "Batch scripting",
        description: "Scripts written in batches for efficient, consistent production.",
      },
      {
        title: "AI production",
        description: "We generate and edit each clip with platform-native pacing.",
      },
      {
        title: "Caption & deliver",
        description: "Burned-in captions, trending audio guidance and ready-to-post files.",
      },
    ],
    deliverables: [
      "Batch of vertical short-form videos",
      "Platform-native captions",
      "Hook & thumbnail variations",
      "Trending audio guidance",
      "Posting-ready exports (9:16, 1:1)",
      "Monthly content calendar",
    ],
    portfolioSlugs: ["pulse-app-ad", "lumen-commercial", "founderos-youtube"],
    faqs: [
      {
        question: "How many social videos do I get per month?",
        answer:
          "Packages typically range from 12 to 60+ clips per month. We scale output to match your posting cadence across TikTok, Reels and Shorts.",
      },
      {
        question: "Do you write the hooks and captions?",
        answer:
          "Yes. Hook strategy, scripting and burned-in captions are all included — engineered for retention and shares.",
      },
      {
        question: "Can you keep everything on-brand?",
        answer:
          "We build a reusable visual system — colors, fonts, motion and tone — so every clip is consistent and recognizable.",
      },
      {
        question: "Which platforms do you produce for?",
        answer:
          "TikTok, Instagram Reels, YouTube Shorts, LinkedIn and Facebook — formatted natively for each.",
      },
    ],
    cta: {
      headline: "Never run out of social content again",
      subline: "Book a call and we'll build your short-form content engine.",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function serviceSlugs(): string[] {
  return services.map((s) => s.slug);
}
