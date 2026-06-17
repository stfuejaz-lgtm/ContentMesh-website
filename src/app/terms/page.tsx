import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Markdown } from "@/components/Markdown";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name}.`,
  path: "/terms",
  noIndex: true,
});

const content = `**Last updated: January 2026**

These terms govern your use of the ${siteConfig.name} website and services.

## Use of our website
You may use this website for lawful purposes only. You agree not to misuse the site or attempt to disrupt its operation.

## Services
Any production services are governed by a separate written agreement (statement of work) signed by both parties. Website content does not constitute a binding offer.

## Intellectual property
All website content, branding and portfolio work shown remain the property of ${siteConfig.name} or its clients. Project deliverables and usage rights are defined in your service agreement.

## No warranties
This website is provided "as is" without warranties of any kind. We do not guarantee that the site will be error-free or uninterrupted.

## Limitation of liability
To the maximum extent permitted by law, ${siteConfig.name} is not liable for any indirect or consequential damages arising from use of this website.

## Contact
Questions about these terms? Email [${siteConfig.email}](mailto:${siteConfig.email}).`;

export default function TermsPage() {
  return (
    <section className="py-14 sm:py-20">
      <div className="container max-w-3xl">
        <Breadcrumbs
          items={[
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms" },
          ]}
        />
        <h1 className="mt-8 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Terms of Service
        </h1>
        <div className="mt-8">
          <Markdown>{content}</Markdown>
        </div>
      </div>
    </section>
  );
}
