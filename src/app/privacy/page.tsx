import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Markdown } from "@/components/Markdown";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name}.`,
  path: "/privacy",
  noIndex: true,
});

const content = `**Last updated: January 2026**

${siteConfig.name} ("we", "us") respects your privacy. This policy explains what information we collect and how we use it.

## Information we collect
We collect information you provide directly — such as your name, email, company and project details when you submit a contact, lead capture or newsletter form. We also collect standard analytics data (such as pages visited and device type) to improve our website.

## How we use information
We use your information to respond to inquiries, schedule discovery calls, deliver requested services and newsletters, and improve our website and offerings. We do not sell your personal information.

## Cookies & analytics
We may use cookies and privacy-respecting analytics to understand site usage. You can control cookies through your browser settings.

## Data sharing
We share information only with service providers who help us operate (such as email and analytics tools), and only as needed to provide our services.

## Your rights
You may request access to, correction of, or deletion of your personal information at any time by emailing us.

## Contact
Questions about this policy? Email [${siteConfig.email}](mailto:${siteConfig.email}).`;

export default function PrivacyPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]}
        />
        <h1 className="mt-8 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Privacy Policy
        </h1>
        <div className="mt-8">
          <Markdown>{content}</Markdown>
        </div>
      </div>
    </section>
  );
}
