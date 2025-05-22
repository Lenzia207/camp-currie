import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";
import { getTranslations } from "next-intl/server";
import CookieBanner from "./Cookies/CookieBanner";
import { CookieConsentProvider } from "./Cookies/CookieConsentContext";
import Footer from "./ui/Footer/Footer";
import { generateLocaleParams } from "@/app/utils";


interface PageWrapperProps {
  readonly landingSection?: (translations: Record<string, string>) => ReactNode;
  readonly headerContent?: (translations: Record<string, string>) => ReactNode;
  readonly pageContent: (translations: Record<string, string>) => ReactNode;
  readonly translationString?: string;
  readonly translationKeys?: string[];
}
export const generateStaticParams = generateLocaleParams;

export default async function PageWrapper({
  landingSection,
  headerContent,
  pageContent,
  translationString,
  translationKeys,
}: PageWrapperProps) {
  const t = await getTranslations(translationString);

  const translations: Record<string, string> = Object.fromEntries(
    (translationKeys ?? []).map((key) => [key, t(key)])
  );

  return (
    <CookieConsentProvider>
      <div className="bg-beige">
        {landingSection?.(translations)}
        <MainNavigation />
        {headerContent?.(translations)}
        <CookieBanner />

        <div
        // className="md:pt-10 md:pl-32 md:pr-32"
        >
          {pageContent(translations)}
        </div>

        <Footer />
      </div>
    </CookieConsentProvider>
  );
}
