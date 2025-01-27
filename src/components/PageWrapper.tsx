import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";
import { getTranslations } from "next-intl/server";

interface PageWrapperProps {
  readonly headerContent?: (t: (key: string) => string) => ReactNode;
  readonly pageContent: (t: (key: string) => string) => ReactNode;
  readonly translationString: string;
}

export default async function PageWrapper({
  headerContent,
  pageContent,
  translationString,
}: PageWrapperProps) {
  const t = await getTranslations(translationString);

  return (
    <div className="bg-background">
      <MainNavigation />

      {headerContent && headerContent(t)}

      <div className="md:pt-10 md:pl-32 md:pr-32 p-10">{pageContent(t)}</div>

      {/* Footer Incoming */}
    </div>
  );
}
