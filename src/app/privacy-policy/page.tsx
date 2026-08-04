import type { Metadata } from "next";
import { dict } from "@/i18n/dictionaries";
import { LegalPlaceholder } from "@/components/LegalPlaceholder";

// Arabic-first SEO title (the Durable page carried a leftover title from a
// different page; fixed here per the migration notes).
export const metadata: Metadata = { title: "سياسة الخصوصية" };

export default function PrivacyPolicyPage() {
  return <LegalPlaceholder title={dict.legal.privacyTitle} body={dict.legal.privacyBody} />;
}
