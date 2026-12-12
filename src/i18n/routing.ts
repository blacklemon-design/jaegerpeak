import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["en", "de"],

  // Used when no locale matches
  defaultLocale: "de",
  localePrefix: "as-needed",
  pathnames: {
    "/": "/",
    "/about": "/about",
    "/services": "/services",
    "/jp-athletics": "/jp-athletics",
    "/impressum": "/impressum",
    "/datenschutzerklaerung": "/datenschutzerklaerung",
    "/#contact": "/#contact"
  },
});
