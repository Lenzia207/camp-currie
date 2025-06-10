"use client";

import CookieGate from "@/components/Cookies/CookieGate";
import AppCard from "@/components/Cards/AppCards";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { theme } from "@/config/theme";
import dynamic from "next/dynamic";
import { ContactCard, ContactPageData } from "./types/types";
import FAQSection from "../home/components/FaqSection";
import VisitUsSection from "./components/VisitUsSection";
import React from "react";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";

// TODO Add to impressum: <a href="https://www.flaticon.com/de/kostenlose-icons/google-maps" title="google maps Icons">Google maps Icons erstellt von Freepik - Flaticon</a>
// TODO Add to impressum: <a href="https://www.flaticon.com/de/kostenlose-icons/kopieren" title="kopieren Icons">Kopieren Icons erstellt von Pixel perfect - Flaticon</a>

// TODO Add copy function for Card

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
      <TitleHeader title={data.title} paragraph={data.description} centred />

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
            action={card.action}
            titleHover={card.titleHover}
            iconHover={card.iconHover}
          />
        ))}
      </div>
      <div className="flex flex-col px-20 mb-10">
        <TitleHeader title={data.locationTitle} fontSize={"medium"} />
        <div className="whitespace-pre-line" style={theme.font.paragraph}>
          {processLinksInText(data.locationDescription, {
            manualLink: {
              searchText: "Ottenschlag 16, 4372 Sankt Georgen am Walde",
              href: "https://www.google.com/maps/place/Ottenschlag+16,+4372+Ottenschlag/@48.3924642,14.8856346,17z",
              icon: "/icons/google-maps-icon.png",
            },
            autoDetectUrls: true,
          })}
        </div>
      </div>
      <CookieGate>
        <StreetMapNoSSR />
      </CookieGate>
      <VisitUsSection {...data.visitUsSection} />
      <FAQSection {...data.faqSection} />
    </div>
  );
}
