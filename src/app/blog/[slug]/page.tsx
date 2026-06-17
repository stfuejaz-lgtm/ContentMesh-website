import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { blogPosts, getPost, getRelatedPosts, formatDate } from "@/content/blog";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema } from "@/lib/schema";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Markdown } from "@/components/Markdown";
import { BlogCard } from "@/components/BlogCard";
import { Section, SectionHeading } from "@/components/ui/Section";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { CTASection } from "@/components/sections/CTASection";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return buildMetadata({ path: `/blog/${slug}` });
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.coverImage,
    type: "article",
    publishedTime: post.publishedAt,
    keywords: post.keywords,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          image: post.coverImage,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          authorName: post.author,
        })}
      />

      <article>
        <header className="border-b border-neutral-200 py-12 dark:border-neutral-800">
          <div className="container">
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Blog", path: "/blog" },
                { name: post.title, path: `/blog/${post.slug}` },
              ]}
            />
            <div className="mx-auto mt-8 max-w-3xl">
              <div className="flex items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
                <span className="rounded-full bg-brand-500/10 px-3 py-1 font-semibold text-brand-700 dark:text-brand-300">
                  {post.category}
                </span>
                <span>{formatDate(post.publishedAt)}</span>
                <span>·</span>
                <span>{post.readingTime} min read</span>
              </div>
              <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
                {post.title}
              </h1>
              <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
                {post.description}
              </p>
              <p className="mt-6 text-sm font-medium text-neutral-700 dark:text-neutral-300">
                By {post.author}
              </p>
            </div>
          </div>
        </header>

        <div className="container py-12 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <Markdown>{post.content}</Markdown>

            <div className="mt-12 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:text-neutral-400"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-12 rounded-3xl border border-neutral-200 bg-neutral-50 p-8 dark:border-neutral-800 dark:bg-neutral-900">
              <h2 className="font-display text-xl font-bold text-neutral-900 dark:text-white">
                Subscribe for more
              </h2>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                Get our latest AI video production guides and case studies.
              </p>
              <div className="mt-5">
                <NewsletterForm />
              </div>
            </div>
          </div>
        </div>
      </article>

      <Section className="bg-neutral-50/50 dark:bg-neutral-900/30">
        <SectionHeading eyebrow="Keep reading" title="Related articles" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </Section>

      <CTASection source={`blog-${post.slug}`} />
    </>
  );
}
