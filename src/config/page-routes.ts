export const pageRoutes = {
  home: (locale: string) => `/${locale}`,
  contactForm: (locale: string) => `/${locale}/kontakt-formular`,
  contact: (locale: string) => `/${locale}/kontakt`,
  aboutUs: (locale: string) => `/${locale}/ueber-uns`,
  animals: (locale: string) => `/${locale}/tiere`,
  animal: (locale: string, animalNameSlug: string) =>
    `/${locale}/tiere/${animalNameSlug}/`,
  newsDetail: (locale: string, slug: string) => `/${locale}/news/${slug}`,
  join: (locale: string) => `/${locale}/mitmachen`,
  farm: (locale: string) => `/${locale}/haus-und-hof`,
  impressum: (locale: string) => `/${locale}/impressum`,
  dataPrivacy: (locale: string) => `/${locale}/datenschutz`,
} as const;

export const subjectOptions = {
  general: "?subject=general",
  join: "?subject=join",
  volunteer: "?subject=volunteer",
  farm: "?subject=farm",
  animals: "?subject=animals",
};
