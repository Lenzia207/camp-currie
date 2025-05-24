import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";
import CookieBanner from "./Cookies/CookieBanner";
import { CookieConsentProvider } from "./Cookies/CookieConsentContext";
import Footer from "./ui/Footer/Footer";
import { generateLocaleParams } from "@/app/utils";

interface PageWrapperProps {
  locale: string;
  readonly landingSection?: ReactNode;
  readonly headerContent?: ReactNode;
  readonly pageContent: ReactNode;
}
export const generateStaticParams = generateLocaleParams;

export default async function PageWrapper({
  landingSection,
  headerContent,
  pageContent,
  locale,
}: PageWrapperProps) {
  return (
    <CookieConsentProvider>
      <div className="bg-background">
        {landingSection}
        <MainNavigation locale={locale} />
        {headerContent}
        <CookieBanner />

        <div>{pageContent}</div>

        <Footer />
      </div>
    </CookieConsentProvider>
  );
}
