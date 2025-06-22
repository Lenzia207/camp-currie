"use client";

import CookieGate from "@/components/Cookies/CookieGate";
import AppCard from "@/components/Cards/AppCards";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { theme } from "@/config/theme";
import dynamic from "next/dynamic";
import { ContactCard, VisitUsSectionData } from "./types/contact-types";
import FAQSection from "../home/components/FaqSection";
import React from "react";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";
import { FAQSectionData } from "../home/types/home-types";
import VisitUsSection from "./components/VisitUsSection";

// TODO Add to impressum: <a href="https://www.flaticon.com/de/kostenlose-icons/google-maps" title="google maps Icons">Google maps Icons erstellt von Freepik - Flaticon</a>
// TODO Add to impressum: <a href="https://www.flaticon.com/de/kostenlose-icons/kopieren" title="kopieren Icons">Kopieren Icons erstellt von Pixel perfect - Flaticon</a>

// Avoid hydration error by using dynamic import
const StreetMapNoSSR = dynamic(
  () => import("./components/StreetMap/StreetMap"),
  { ssr: false }
);

interface KontaktScreenProps {
  title: string;
  description: string;
  contactCards: ContactCard[];
  locationTitle: string;
  locationDescription: string;
  visitUsSection: VisitUsSectionData;
  faqSection: FAQSectionData;
}

export default function ContactScreen({
  title,
  description,
  contactCards,
  locationTitle,
  locationDescription,
  visitUsSection,
  faqSection,
}: KontaktScreenProps) {
  return (
    <div>
      <TitleHeader title={title} paragraph={description} centred />

      <div className="flex gap-10 justify-center items-stretch flex-wrap py-20">
        {contactCards.map((card: ContactCard, id) => (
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
        <TitleHeader title={locationTitle} fontSize={"medium"} />
        <div className="whitespace-pre-line" style={theme.font.paragraph}>
          {processLinksInText(locationDescription, {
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
      <VisitUsSection {...visitUsSection} />
      <FAQSection {...faqSection} />
    </div>
  );
}
