import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";
import CookieBanner from "./Cookies/CookieBanner";
import { CookieConsentProvider } from "./Cookies/CookieConsentContext";
import Footer from "./ui/Footer/Footer";

interface PageWrapperProps {
  locale: string;
  readonly landingSection?: ReactNode;
  readonly pageContent: ReactNode;
}

export default async function PageWrapper({
  locale,
  landingSection,
  pageContent,
}: PageWrapperProps) {
  return (
    <CookieConsentProvider>
      <div className="bg-background">
        {landingSection}
        <MainNavigation locale={locale} />

        {/* <CookieBanner /> */}

        <div>{pageContent}</div>

        <Footer locale={locale} />
      </div>
    </CookieConsentProvider>
  );
}
