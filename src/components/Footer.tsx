import Link from "next/link";
import { Logo } from "./Logo";
import { NewsletterForm } from "./forms/NewsletterForm";
import { footerLinks, siteConfig } from "@/lib/site";
import { Youtube, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/40 bg-white/30 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tagline />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {siteConfig.tagline}. We create documentaries, commercials,
              YouTube videos, explainers and social content with advanced AI
              filmmaking workflows.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <SocialLink href={siteConfig.socials.youtube} label="YouTube">
                <Youtube className="h-5 w-5" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.linkedin} label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </SocialLink>
              <SocialLink href={siteConfig.socials.instagram} label="Instagram">
                <Instagram className="h-5 w-5" />
              </SocialLink>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <FooterColumn title="Services" links={footerLinks.services} />
            <FooterColumn title="Company" links={footerLinks.company} />
            <FooterColumn title="Legal" links={footerLinks.legal} />
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
              Get AI video insights
            </h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Tactics, case studies and tools — no spam.
            </p>
            <div className="mt-4">
              <NewsletterForm compact />
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 text-sm text-neutral-500 dark:border-neutral-800 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-neutral-900 dark:hover:text-white"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { title: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm text-neutral-600 transition-colors hover:text-brand-600 dark:text-neutral-400 dark:hover:text-brand-400"
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-neutral-800 dark:text-neutral-400 dark:hover:text-brand-400"
    >
      {children}
    </a>
  );
}
