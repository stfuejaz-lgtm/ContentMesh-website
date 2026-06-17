import { Mail, Phone, MapPin, Clock, CalendarCheck, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact — Book a Discovery Call",
  description:
    "Book a free discovery call with Content Mesh Studios. Tell us about your AI video production project and we'll map a plan tailored to your goals.",
  path: "/contact",
});

const callIncludes = [
  "A review of your goals and current content",
  "Recommended formats and channels",
  "A tailored production plan and timeline",
  "Transparent pricing — no obligation",
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-neutral-200 py-14 dark:border-neutral-800">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]}
          />
          <div className="mt-8 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              Let&apos;s talk
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-5xl">
              Book your free discovery call
            </h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-300">
              Tell us what you want to create. We&apos;ll respond within one
              business day to schedule a strategy call and map out your
              production plan.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="rounded-[2rem] border border-neutral-200 bg-white p-7 dark:border-neutral-800 dark:bg-neutral-900 sm:p-10">
                <h2 className="font-display text-2xl font-bold text-neutral-900 dark:text-white">
                  Start your project
                </h2>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                  Fields marked with * are required.
                </p>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-[2rem] border border-brand-500/20 bg-brand-500/5 p-7">
                <div className="flex items-center gap-2 text-brand-700 dark:text-brand-300">
                  <CalendarCheck className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    Strategy Call
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-neutral-900 dark:text-white">
                  What you&apos;ll get on the call
                </h3>
                <ul className="mt-5 space-y-3">
                  {callIncludes.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[2rem] border border-neutral-200 bg-white p-7 dark:border-neutral-800 dark:bg-neutral-900">
                <h3 className="font-display text-lg font-bold text-neutral-900 dark:text-white">
                  Other ways to reach us
                </h3>
                <ul className="mt-5 space-y-4 text-sm">
                  <ContactItem icon={Mail} label="Email">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-brand-600 hover:underline dark:text-brand-400"
                    >
                      {siteConfig.email}
                    </a>
                  </ContactItem>
                  <ContactItem icon={Phone} label="Phone">
                    <a
                      href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                      className="text-neutral-700 dark:text-neutral-300"
                    >
                      {siteConfig.phone}
                    </a>
                  </ContactItem>
                  <ContactItem icon={MapPin} label="Studio">
                    <span className="text-neutral-700 dark:text-neutral-300">
                      {siteConfig.address.city}, {siteConfig.address.region} ·
                      Serving clients worldwide
                    </span>
                  </ContactItem>
                  <ContactItem icon={Clock} label="Response time">
                    <span className="text-neutral-700 dark:text-neutral-300">
                      Within one business day
                    </span>
                  </ContactItem>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
          {label}
        </p>
        <div className="mt-0.5">{children}</div>
      </div>
    </li>
  );
}
