export const pageRoutes = {
  home: (locale: string) => `/${locale}`,
  contactForm: (locale: string) => `/${locale}/kontakt-formular`,
  contact: (locale: string) => `/${locale}/kontakt`,
  aboutUs: (locale: string) => `/${locale}/ueber-uns`,
  animals: (locale: string) => `/${locale}/tiere`,
  join: (locale: string) => `/${locale}/mitmachen`,
  farm: (locale: string) => `/${locale}/haus-und-hof`,
} as const;
