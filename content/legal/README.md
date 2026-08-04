# Legal content

`/privacy-policy` and `/terms` currently render bilingual placeholders on
purpose. The privacy policy from the old Durable site (effective May 2018)
must **not** be migrated: it covers the discontinued "RTD VIP" mobile app,
describes the company as an intermediary marketplace that "does not provide
services directly" (the opposite of the chauffeur business), declares Android
app permissions from a food-delivery template, references Google Plus, uses a
contact address on a different domain (`info@rtdvvip.com`), and predates
Saudi Arabia's PDPL.

Next steps:

1. Have a Saudi lawyer draft a PDPL-compliant privacy policy for a chauffeur
   service that collects names, phone numbers, emails, company names and trip
   details through the site and the concierge booking platform.
2. Draft matching terms of service.
3. Replace the placeholder copy in `src/i18n/dictionaries.ts` (`legal`
   section) or promote the pages to full content pages.

For reference, archive the legacy policy here as
`legacy-privacy-2018.html`. It can be extracted from the old site while it is
still up:

```bash
curl -s https://rtd.sa/privacy-policy \
  | grep -o '<script id="__NEXT_DATA__"[^>]*>.*</script>' \
  | sed 's/.*json">//;s/<\/script>.*//' \
  | jq -r '.props.pageProps.page.blocks[].content // empty' > legacy-privacy-2018.html
```
