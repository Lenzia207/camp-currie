import { Locale, routing } from "./routing";

// Static message loader for static export builds
export async function getStaticMessages(locale: string) {
  // Ensure that a valid locale is used
  if (!routing.locales.includes(locale as Locale)) {
    locale = routing.defaultLocale;
  }

  try {
    const messages = {
      ...(await import(`../../messages/${locale}/common.json`)).default,
      ...(await import(`../../messages/${locale}/home.json`)).default,
      ...(await import(`../../messages/${locale}/farm.json`)).default,
      ...(await import(`../../messages/${locale}/animals.json`)).default,
      ...(await import(`../../messages/${locale}/about.json`)).default,
      ...(await import(`../../messages/${locale}/faq.json`)).default,
      ...(await import(`../../messages/${locale}/news.json`)).default,
      ...(await import(`../../messages/${locale}/contact.json`)).default,
      ...(await import(`../../messages/${locale}/contact-form.json`)).default,
      ...(await import(`../../messages/${locale}/join.json`)).default,
      ...(await import(`../../messages/${locale}/footer.json`)).default,
      ...(await import(`../../messages/${locale}/imprint.json`)).default,
      ...(await import(`../../messages/${locale}/data-privacy.json`)).default,
    };

    return messages;
  } catch (error) {
    console.warn(`Failed to load messages for locale ${locale}:`, error);
    // Fallback to default locale if the requested locale fails
    if (locale !== routing.defaultLocale) {
      return getStaticMessages(routing.defaultLocale);
    }
    return {};
  }
}

// For static builds, we don't use getRequestConfig
// Instead, messages are loaded directly in components that need them
export const isStaticBuild = true;
