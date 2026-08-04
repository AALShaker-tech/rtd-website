import type { Metadata } from "next";
import { dict } from "@/i18n/dictionaries";
import { LegalPlaceholder } from "@/components/LegalPlaceholder";

export const metadata: Metadata = { title: "الشروط والأحكام" };

export default function TermsPage() {
  return <LegalPlaceholder title={dict.legal.termsTitle} body={dict.legal.termsBody} />;
}
