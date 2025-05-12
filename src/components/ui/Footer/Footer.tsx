"use client";
import React, { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { FooterData, getFooterData } from "@/data/footer";
import FooterUI from "./FooterUI";

export default function Footer () {
  const t = useTranslations("Footer");
  const [footerData, setFooterData] = useState<FooterData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchNavItems() {
      try {
        const data = await getFooterData(t);
        setFooterData(data);
      } catch (error) {
        console.error('Error fetching footer data:', error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchNavItems();
  }, [t]);

  if (isLoading || !footerData) {
    return <div>Loading...</div>; 
  }

  return (
    <div>
      <FooterUI
        titleAddress={footerData.address.title}
        addressStreet={footerData.address.street}
        addressPlace={footerData.address.zip}
        titleContact={footerData.contact.title}
        contactPhone={footerData.contact.phone}
        contactEmail={footerData.contact.email}
        titleRights={footerData.legal.title}
        imprint={footerData.legal.items[0].label}
        imprintLink={footerData.legal.items[0].href}
        dataPrivacy={footerData.legal.items[1].label}
        dataPrivacyLink={footerData.legal.items[1].href}
        copyRights={footerData.copyright}
      />
    </div>
  );
};

