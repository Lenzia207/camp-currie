import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";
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
    <div className="bg-background">
        {landingSection}
        <MainNavigation locale={locale} />

        <div>{pageContent}</div>

        <Footer locale={locale} />
    </div>
  );
}
