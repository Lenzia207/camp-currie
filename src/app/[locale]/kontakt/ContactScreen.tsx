"use client";

import AppCard from "@/components/Cards/AppCards";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import dynamic from "next/dynamic";
import {
  ContactCard,
  LocationCard,
  VisitUsSectionData,
} from "./types/contact-types";
import FAQSection from "../home/components/FaqSection";
import React from "react";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";
import { FAQSectionData } from "../home/types/home-types";
import VisitUsSection from "./components/VisitUsSection";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import AppButton from "@/components/ui/Buttons/AppButton";

// Avoid hydration error by using dynamic import
// const StreetMapNoSSR = dynamic(
//   () => import("./components/StreetMap/StreetMap"),
//   { ssr: false }
// );

// https://fahrplan.oebb.at/webapp/?S=Linz&Z=K%C3%B6nigswiesen%20Kirche#!P|TP!H|719717
interface KontaktScreenProps {
  title: string;
  description: string;
  contactCards: ContactCard[];
  locationCards: LocationCard[];
  locationTitle: string;
  arrivalByBus: string;
  arrivalByCar: string;
  visitUsSection: VisitUsSectionData;
  faqSection: FAQSectionData;
}

export default function ContactScreen({
  title,
  description,
  contactCards,
  locationTitle,
  arrivalByBus,
  locationCards,
  arrivalByCar,
  visitUsSection,
  faqSection,
}: KontaktScreenProps) {
  return (
    <>
      <div className="px-6 lg:px-20">
        <TitleHeader title={title} paragraph={description} centred />
      </div>
      <div className="flex gap-10 justify-center items-stretch flex-wrap lg:py-20 py-10">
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
            onMobileText={card.titleHover}
            onMobileButton={"ExternalLink"}
          />
        ))}
      </div>
      {/* Directions Section */}
      <SectionWrapper title={locationTitle}>
        <div className="paragraph-sm lg:paragraph-sm lg:paragraph lg:paragraph-sm whitespace-pre-line px-4">
          <p className="paragraph">{arrivalByBus}</p>
          <div className="flex gap-10 justify-center items-stretch flex-wrap lg:py-20 py-10">
            {locationCards.map((card: LocationCard, id) => (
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
                onMobileText={card.titleHover}
                onMobileButton={"ExternalLink"}
              />
            ))}
          </div>

          <div className="paragraph space-y-8">
            <p>{arrivalByCar}</p>
            <AppButton
              variant={"general"}
              type={"button"}
              text={"Anreise mit Auto in Google Maps"}
              font={"titleSmall"}
              onClick={() => {
                window.open(
                  "https://www.google.com/maps/place/Camp+Currie/@48.3924642,14.8856346,611m/data=!3m1!1e3!4m6!3m5!1s0x477255b63a2cc10f:0x45ff3a8310b1a2b4!8m2!3d48.3924607!4d14.8882095!16s%2Fg%2F11k9d8rmwl?entry=ttu&g_ep=EgoyMDI1MTAwOC4wIKXMDSoASAFQAw%3D%3D",
                  "_blank",
                  "noopener,noreferrer"
                );
              }}
            />
          </div>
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
