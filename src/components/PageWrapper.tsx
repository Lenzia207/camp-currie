import { ReactNode } from "react";
import MainNavigation from "./ui/MainNavigation/MainNavigation";
import { getTranslations } from "next-intl/server";

interface PageWrapperProps {
  readonly headerContent?: (translations: Record<string, string>) => ReactNode;
  readonly pageContent: (translations: Record<string, string>) => ReactNode;
  readonly translationString: string;
  readonly translationKeys: string[];
}

export default async function PageWrapper({
  headerContent,
  pageContent,
  translationString,
  translationKeys,
}: PageWrapperProps) {
  const t = await getTranslations(translationString);

  const translations: Record<string, string> = Object.fromEntries(
    translationKeys.map((key) => [key, t(key)])
  );

  return (
    <div className="bg-background">
      <MainNavigation />

      {headerContent?.(translations)}

      <div className="md:pt-10 md:pl-32 md:pr-32 p-10">{pageContent(translations)}</div>

      {/* Footer Incoming */}
    </div>
  );
}
