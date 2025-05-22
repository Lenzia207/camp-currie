"use client";

import CookieGate from "@/components/Cookies/CookieGate";
import AppCard from "@/components/ui/Cards/AppCards";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { theme } from "@/config/theme";
import { contactEmail, contactPhone, facebookWebLink } from "@/config/webLinks";
import dynamic from "next/dynamic";
import { ContactCard, ContactPageData } from "./types/types";

// Avoid hydration error by using dynamic import
const StreetMapNoSSR = dynamic(
  () => import("./components/StreetMap/StreetMap"),
  { ssr: false }
);

interface KontaktScreenProps {
  data: ContactPageData;
}

export default function KontaktScreen({ data }: KontaktScreenProps) {
  return (
    <div>
      <div className="flex flex-col items-center">
        <TitleHeader title={data.pageTitle} />

        <p style={theme.font.paragraph}>{data.pageDescription}</p>
      </div>

      <div className="flex flex-row gap-10 justify-center items-stretch flex-wrap py-20">
        {data.contactCards.map((card: ContactCard, id) => (
          <AppCard
            key={id}
            variant="icon"
            title={card.title}
            description={card.description}
            iconName={card.icon}
            iconColor="text-white"
            withIconBackground
            href={card.href}
          />
        ))}
      </div>
      <CookieGate>
        <StreetMapNoSSR />
      </CookieGate>
    </div>
  );
}
