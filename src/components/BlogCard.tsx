import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/content/blog";
import { formatDate } from "@/content/blog";

export function BlogCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-neutral-800 dark:bg-neutral-900 ${
        featured ? "md:col-span-2 md:flex-row" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "md:w-1/2" : ""
        } aspect-[16/9]`}
      >
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "md:justify-center md:p-8" : ""}`}>
        <div className="flex items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
          <span className="rounded-full bg-brand-500/10 px-2.5 py-1 font-semibold text-brand-700 dark:text-brand-300">
            {post.category}
          </span>
          <span>{post.readingTime} min read</span>
        </div>
        <h3
          className={`mt-3 font-display font-bold text-neutral-900 dark:text-white ${
            featured ? "text-2xl" : "text-lg"
          }`}
        >
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-neutral-600 dark:text-neutral-400">
          {post.description}
        </p>
        <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400">
          {formatDate(post.publishedAt)}
        </p>
      </div>
    </Link>
  );
}
