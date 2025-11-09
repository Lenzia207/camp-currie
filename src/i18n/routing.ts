import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ["de"],

  // Used when no locale matches
  defaultLocale: "de",

  pathnames: {
    "/": {
      // en: "/",
      de: "/",
    },
    "/ueber-uns": {
      // en: "/about-us",
      de: "/ueber-uns",
    },
    "/haus-und-hof": {
      // en: "/house-and-farm",
      de: "/haus-und-hof",
    },
    "/tiere": {
      // en: "/animals",
      de: "/tiere",
    },
    "/kontakt": {
      // en: "/contact",
      de: "/kontakt",
    },
    "/kontakt-formular": {
      // en: "/contact-form",
      de: "/kontakt-formular",
    },
    "/news": {
      // en: "/news",
      de: "/news",
    },
    "/mitmachen": {
      // en: "/member",
      de: "/mitmachen",
    },
    "/shop": {
      // en: "/shop",
      de: "/shop",
    },

    "/impressum": {
      // en: "/imprint",
      de: "/impressum",
    },
    "/datenschutz": {
      // en: "/privacy",
      de: "/datenschutz",
    },
  },
});

export type Locale = (typeof routing.locales)[number];

// Lightweight wrappers around Next.js' navigation APIs
// that will consider the routing configuration
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
