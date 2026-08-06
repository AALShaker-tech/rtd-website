import localFont from "next/font/local";

/**
 * IBM Plex Sans Arabic, self-hosted (files vendored from
 * @fontsource/ibm-plex-sans-arabic). next/font/local instead of
 * next/font/google so builds never depend on reaching fonts.googleapis.com.
 */
export const arabicFont = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2", weight: "500" },
    { path: "./fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2", weight: "600" },
    { path: "./fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2", weight: "700" },
    { path: "./fonts/ibm-plex-sans-arabic-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-sans-arabic-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/ibm-plex-sans-arabic-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/ibm-plex-sans-arabic-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-arabic",
  display: "swap",
});
