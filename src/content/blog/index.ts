import type { BlogPost } from "./types";
import { post as agencyGuide } from "./posts/ai-video-production-agency-guide";
import { post as documentary } from "./posts/ai-documentary-production";
import { post as commercial } from "./posts/ai-commercial-production";
import { post as bestGenerator } from "./posts/best-ai-video-generator";
import { post as veoComparison } from "./posts/veo-vs-runway-vs-kling";
import { post as videoMarketing } from "./posts/ai-video-marketing";

export * from "./types";

export const blogPosts: BlogPost[] = [
  agencyGuide,
  documentary,
  commercial,
  bestGenerator,
  veoComparison,
  videoMarketing,
].sort(
  (a, b) =>
    new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
);

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPost[] {
  const current = getPost(slug);
  if (!current) return blogPosts.slice(0, limit);
  const sameCategory = blogPosts.filter(
    (p) => p.slug !== slug && p.category === current.category
  );
  const others = blogPosts.filter(
    (p) => p.slug !== slug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
