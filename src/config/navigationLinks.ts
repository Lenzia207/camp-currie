export async function getNavItems(t: (key: string) => string) {

  return [
    { href: "/haus-und-hof", label: t("farm") },
    { href: "/shop", label: t("shop") },
    { href: "/mitglied", label: t("member") },
    // { href: "/news", label: t("news") },
    { href: "/kontakt", label: t("contact") },
  ];
}
