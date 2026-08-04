import type { Block } from "@/lib/content";
import { Section, SectionHeading } from "./Section";

export function PricingTable({ block }: { block: Block }) {
  return (
    <Section block={block}>
      <SectionHeading block={block} />
      <div className="mt-10 grid w-full gap-6 md:grid-cols-2 xl:grid-cols-4">
        {(block.plans ?? []).map((plan) => (
          <div
            key={plan.title}
            className={`relative flex flex-col rounded-2xl p-6 ${
              plan.popular ? "bg-teal text-ink shadow-xl ring-2 ring-teal" : "bg-white/5 ring-1 ring-white/15"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 start-6 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">
                الأكثر طلباً
              </span>
            )}
            <h3 className="font-heading text-xl">{plan.title}</h3>
            <p className="mt-4 text-3xl font-bold">{plan.price}</p>
            {plan.unit && <p className="text-sm opacity-70">{plan.unit}</p>}
            {plan.desc && <p className="mt-3 text-sm leading-relaxed opacity-85">{plan.desc}</p>}
            {!!plan.features?.length && (
              <ul className="mt-5 space-y-2 border-t border-current/15 pt-5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span aria-hidden>✓</span> {f}
                  </li>
                ))}
              </ul>
            )}
            <a
              href="#contact"
              className={`mt-auto pt-6 text-center font-semibold underline underline-offset-4 ${plan.popular ? "" : "opacity-90"}`}
            >
              تواصل معنا
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}
