import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogCard } from "@/components/BlogCard";
import { BlogList } from "@/components/BlogList";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { blogPosts } from "@/content/blog";

export const metadata = buildMetadata({
  title: "Blog — AI Video Production Insights",
  description:
    "Guides, comparisons and strategy on AI video production, AI filmmaking, Veo, YouTube automation, AI commercials and documentary production.",
  path: "/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      <section className="border-b border-neutral-200 py-16 dark:border-neutral-800 sm:py-20">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Blog
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              AI video production, decoded
            </h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
              Practical guides, model comparisons and strategy for producing
              video with AI — from documentaries to high-converting commercials.
            </p>
          </div>
        </div>
      </section>

      {featured && (
        <section className="pt-16">
          <div className="container">
            <div className="grid gap-6 md:grid-cols-2">
              <BlogCard post={featured} featured />
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container">
          <BlogList posts={rest.length > 0 ? rest : blogPosts} />
        </div>
      </section>

      <section className="pb-24">
        <div className="container">
          <div className="rounded-[2rem] border border-neutral-200 bg-neutral-50 p-8 text-center dark:border-neutral-800 dark:bg-neutral-900 sm:p-12">
            <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl">
              Get AI video insights in your inbox
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-neutral-600 dark:text-neutral-300">
              Tactics, case studies and new tools. No spam — unsubscribe anytime.
            </p>
            <div className="mx-auto mt-6 max-w-md">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
