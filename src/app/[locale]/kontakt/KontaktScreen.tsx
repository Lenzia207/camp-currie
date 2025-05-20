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
        {data.contactCards.map((card: ContactCard) => (
          <AppCard
            key={card.id}
            variant="icon"
            title={card.title}
            description={card.description}
            iconName={card.icon}
            iconColor="text-white"
            withIconBackground
            href={card.href }
          />
        ))}
      </div>

      {/* <ul className="flex flex-row space-x-4 justify-between"> */}
      {/* <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.email}</span>
          <span>{contactEmail}</span>
        </li>

        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.phone}</span>
          <span>{contactPhone}</span>
        </li> */}
      {/* 
        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.socialMedia}</span>
          <span>
            <a href={facebookWebLink} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </span>
        </li>
      </ul> */}
      {/* 
      <div className="pt-8">
        <TitleHeader title={translations.location} />
      </div> */}

      {/* <ul className="space-y-4 pb-10">
        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.address}</span>
          <span>
            Ottenschlag 16, <br /> 4372 Sankt Georgen am Walde
          </span>
        </li>

        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.description}</span>
          <span>
            Die Anreise mit dem Bus ist möglich. Nutzen Sie hierfür die
            ÖBB-Haltestellen „Königswiesen Kirche“ oder „Königswiesen
            Linzerstraße“
          </span>
        </li>
      </ul> */}

      <CookieGate>
        <StreetMapNoSSR />
      </CookieGate>
    </div>
  );
}
