import type { Metadata } from "next";
import { privacyMeta, privacySections } from "@/content/privacy";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t(privacyMeta.title), description: t(privacyMeta.description) };
}

export default async function PrivacyPolicyPage() {
  const { t } = await getT();
  return (
    <article className="container-site max-w-3xl py-16 sm:py-24">
      <h1 className="h-display text-4xl">{t(privacyMeta.title)}</h1>
      <div className="mt-10 space-y-10 leading-relaxed text-white/80">
        {privacySections.map((section, i) => (
          <section key={i}>
            {section.heading && (
              <h2 className="mb-4 text-xl font-bold text-white">{t(section.heading)}</h2>
            )}
            <div className="space-y-4">
              {section.paragraphs.map((p, j) => (
                <p key={j}>{t(p)}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
