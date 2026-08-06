import type { Metadata } from "next";
import { aboutBlocks, aboutMeta } from "@/content/about";
import { getT } from "@/i18n/server";
import { WaveDivider } from "@/components/WaveDivider";
import { Reveal } from "@/components/Reveal";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t(aboutMeta.title), description: t(aboutMeta.description) };
}

export default async function AboutPage() {
  const { t } = await getT();
  return (
    <>
      {aboutBlocks.map((block, i) => {
        const dark = block.tone === "dark";
        const next = aboutBlocks[i + 1];
        return (
          <section key={block.id} className={dark ? "bg-night text-white" : "bg-cream text-charcoal"}>
            <div className="container-site py-20 sm:py-28">
              <Reveal>
                <span className={`eyebrow ${dark ? "" : "!border-charcoal/40 !text-charcoal"}`}>
                  {t(block.eyebrow)}
                </span>
                <h2 className="h-display mt-5 max-w-2xl text-3xl sm:text-5xl">{t(block.title)}</h2>
                <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-charcoal/75"}`}>
                  {t(block.body)}
                </p>
                {block.services && (
                  <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
                    {block.services.map((s) => (
                      <li key={s.en} className="flex items-center gap-3 text-base font-medium">
                        <span className="h-2 w-2 rounded-full bg-mint" aria-hidden="true" />
                        {t(s)}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
            {next && (
              <WaveDivider
                variant={i % 2 === 0 ? "s-curve" : "arc"}
                fill={next.tone === "dark" ? "var(--bg-black)" : "var(--cream)"}
                className={dark ? "bg-night" : "bg-cream"}
              />
            )}
          </section>
        );
      })}
    </>
  );
}
