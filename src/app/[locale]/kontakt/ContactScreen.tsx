"use client";

import AppCard from "@/components/Cards/AppCards";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import dynamic from "next/dynamic";
import { ContactCard, VisitUsSectionData } from "./types/contact-types";
import FAQSection from "../home/components/FaqSection";
import React from "react";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";
import { FAQSectionData } from "../home/types/home-types";
import VisitUsSection from "./components/VisitUsSection";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

// TODO Add to impressum: <a href="https://www.flaticon.com/de/kostenlose-icons/google-maps" title="google maps Icons">Google maps Icons erstellt von Freepik - Flaticon</a>
// TODO Add to impressum: <a href="https://www.flaticon.com/de/kostenlose-icons/kopieren" title="kopieren Icons">Kopieren Icons erstellt von Pixel perfect - Flaticon</a>
// TODO Add to impressum: <a href="https://iconscout.com/lottie-animations/home-movement-worker" class="text-underline font-size-sm" target="_blank">Home Movement Worker</a> by <a href="https://iconscout.com/de/contributors/tanjilmah/:assets" class="text-underline font-size-sm">Animaio Studio</a> on <a href="https://iconscout.com" class="text-underline font-size-sm">IconScout</a>

// Avoid hydration error by using dynamic import
// const StreetMapNoSSR = dynamic(
//   () => import("./components/StreetMap/StreetMap"),
//   { ssr: false }
// );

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
    <>
      <div className="px-6 lg:px-20">
        <TitleHeader title={title} paragraph={description} centred />
      </div>
      <div className="flex gap-10 justify-center items-stretch flex-wrap lg:py-20">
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
            newTab={true}
          />
        ))}
      </div>
      {/* Directions Section */}
      <SectionWrapper title={locationTitle}>
        <div className="paragraph-sm lg:paragraph-sm lg:paragraph-sm lg:paragraph whitespace-pre-line px-4">
          {processLinksInText(locationDescription, {
            manualLink: {
              searchText: "Ottenschlag 16, 4372 Sankt Georgen am Walde",
              href: "https://www.google.com/maps/place/Ottenschlag+16,+4372+Ottenschlag/@48.3924642,14.8856346,17z",
              icon: "/icons/google-maps-icon.png",
            },
            autoDetectUrls: true,
          })}
        </div>
      </SectionWrapper>
      {/* <CookieGate>
        <StreetMapNoSSR />
      </CookieGate> */}
      <VisitUsSection {...visitUsSection} />
      <FAQSection {...faqSection} />
    </>
  );
}
