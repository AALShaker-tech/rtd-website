import { Suspense } from "react";
import type { Metadata } from "next";
import { tripsContent as tc } from "@/content/trips";
import { getT } from "@/i18n/server";
import { TripsExplorer } from "@/components/TripsExplorer";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return {
    title: t({ ar: "الرحلات والأسعار", en: "Trips & pricing" }),
    description: t({ ar: "استعرض رحلات رتد وقارن الفئات والأسعار.", en: "Browse RTD trips and compare classes and prices." }),
  };
}

/** The one page that breaks the dark theme — light background. */
export default async function TripsPage() {
  const { t } = await getT();
  return (
    <div className="bg-cream py-16 sm:py-20">
      <div className="container-site">
        <h1 className="h-display text-center text-4xl text-charcoal sm:text-5xl">{t(tc.title)}</h1>
        <div className="mt-12">
          <Suspense>
            <TripsExplorer />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
