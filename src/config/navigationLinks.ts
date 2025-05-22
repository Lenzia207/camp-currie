import { routing } from '@/i18n/routing';

export async function getNavItems(t: (key: string) => string) {
  return [
    { href: "/ueber-uns" as keyof typeof routing.pathnames, label: t("about") },
    { href: "/haus-und-hof" as keyof typeof routing.pathnames, label: t("farm") },
    { href: "/tiere" as keyof typeof routing.pathnames, label: t("animals") },
    // { href: "/shop" as keyof typeof routing.pathnames, label: t("shop") },
    { href: "/mitmachen" as keyof typeof routing.pathnames, label: t("member") },
    { href: "/news" as keyof typeof routing.pathnames, label: t("news") },
    { href: "/kontakt" as keyof typeof routing.pathnames, label: t("contact") },
  ];
}
