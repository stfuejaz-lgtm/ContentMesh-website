export const siteConfig = {
  name: "Content Mesh Studios",
  shortName: "Content Mesh",
  tagline: "AI Video Production Agency for Brands, Businesses & Creators",
  description:
    "Content Mesh Studios is an AI video production agency creating documentaries, commercials, YouTube videos, educational content, explainers, and social media videos with advanced AI filmmaking workflows.",
  // Update this to your production domain before deploying.
  url: "https://contentmeshstudios.com",
  ogImage: "/api/og",
  email: "hello@contentmeshstudios.com",
  phone: "+1 (415) 555-0142",
  bookingUrl: "/contact",
  address: {
    street: "2261 Market Street, Suite 4180",
    city: "San Francisco",
    region: "CA",
    postalCode: "94114",
    country: "US",
  },
  founded: "2023",
  socials: {
    youtube: "https://youtube.com/@contentmeshstudios",
    x: "https://x.com/contentmeshstudios",
    linkedin: "https://www.linkedin.com/company/contentmeshstudios",
    instagram: "https://instagram.com/contentmeshstudios",
  },
  keywords: [
    "AI Video Production Agency",
    "AI Video Production Company",
    "AI Video Creation Services",
    "AI Documentary Production",
    "AI Commercial Production",
    "AI YouTube Video Production",
    "AI Explainer Video Production",
    "AI Video Marketing",
    "AI Filmmaking",
    "AI Content Production",
  ],
};

export type SiteConfig = typeof siteConfig;

export const mainNav = [
  { title: "Services", href: "/#services" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Case Studies", href: "/case-studies" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export const serviceNav = [
  { title: "AI Video Production Agency", href: "/ai-video-production-agency" },
  { title: "AI Documentary Production", href: "/ai-documentary-production" },
  { title: "AI Commercial Production", href: "/ai-commercial-production" },
  { title: "AI YouTube Video Production", href: "/ai-youtube-video-production" },
  { title: "AI Explainer Video Production", href: "/ai-explainer-video-production" },
  {
    title: "AI Social Media Video Production",
    href: "/ai-social-media-video-production",
  },
];

export const footerLinks = {
  services: serviceNav,
  company: [
    { title: "Portfolio", href: "/portfolio" },
    { title: "Case Studies", href: "/case-studies" },
    { title: "Blog", href: "/blog" },
    { title: "Contact", href: "/contact" },
  ],
  legal: [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms of Service", href: "/terms" },
  ],
};
