import { routing } from '@/i18n/routing';

export async function getNavItems(t: (key: string) => string) {
  return [
    { href: "/haus-und-hof" as keyof typeof routing.pathnames, label: t("farm") },
    { href: "/shop" as keyof typeof routing.pathnames, label: t("shop") },
    { href: "/mitglied" as keyof typeof routing.pathnames, label: t("member") },
    { href: "/news" as keyof typeof routing.pathnames, label: t("news") },
    { href: "/kontakt" as keyof typeof routing.pathnames, label: t("contact") },
  ];
}
