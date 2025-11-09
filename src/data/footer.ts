import { routing } from "@/i18n/routing";

export interface FooterData {
  address: {
    title: string;
    street: string;
    zip: string;
  };
  contact: {
    title: string;
    phone: string;
    email: string;
  };
  legal: {
    title: string;
    items: Array<{
      href: keyof typeof routing.pathnames;
      label: string;
    }>;
  };
  copyright: string;
}

export async function getFooterData(
  t: (key: string) => string
): Promise<FooterData> {
  return {
    address: {
      title: t("titleAddress"),
      street: t("addressStreet"),
      zip: t("addressZip"),
    },
    contact: {
      title: t("titleContact"),
      phone: t("contactPhone"),
      email: t("contactEmail"),
    },
    legal: {
      title: t("titleRights"),
      items: [
        { href: "/impressum", label: t("imprint") },
        { href: "/datenschutz", label: t("privacyPolicy") },
      ],
    },
    copyright: t("copyRights"),
  };
}
