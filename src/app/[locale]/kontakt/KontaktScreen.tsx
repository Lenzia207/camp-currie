"use client";

import CookieGate from "@/components/Cookies/CookieGate";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { theme } from "@/config/theme";
import { contactEmail, contactPhone, facebookWebLink } from "@/config/webLinks";
import dynamic from "next/dynamic";

// Avoid hydration error by using dynamic import
const StreetMapNoSSR = dynamic(
  () => import("./components/StreetMap/StreetMap"),
  { ssr: false }
);

interface KontaktScreenProps {
  readonly translations: Record<string, string>;
}

export default function KontaktScreen({ translations }: KontaktScreenProps) {
  return (
    <div>
      <TitleHeader title={translations.title} />

      <ul className="flex flex-row space-x-4 justify-between">
        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.email}</span>
          <span>{contactEmail}</span>
        </li>

        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.phone}</span>
          <span>{contactPhone}</span>
        </li>

        <li className="flex flex-col items-start">
          <span style={theme.font.titleSmall}>{translations.socialMedia}</span>
          <span>
            <a href={facebookWebLink} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>
          </span>
        </li>
      </ul>

      <div className="pt-8">
        <TitleHeader title={translations.location} />
      </div>

      <ul className="space-y-4 pb-10">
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
      </ul>

      <CookieGate>
        <StreetMapNoSSR />
      </CookieGate>
    </div>
  );
}
