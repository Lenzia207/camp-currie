// services/homeService.ts
import { HomePageData } from "../types/types";
import { getTranslations } from "next-intl/server";

/*
 * Fetches the translation data for the home page.
 */
export async function fetchTranslationHomePageData(): Promise<HomePageData> {
  const t = await getTranslations("HomePage");

  // IDs of all cards in the about section
  // This should be replaced with a dynamic fetch from the backend or a config file
  const cardIds = ["1", "2", "3"];

  return {
    aboutSection: {
        title: t("aboutUsTitle"),
        description: t("aboutUsDescription"),
      cards: cardIds.map((id) => ({
        id,
        title: t(`aboutCards.${id}.title`),
        description: t(`aboutCards.${id}.description`),
        icon: t(`aboutCards.${id}.icon`),
      })),
    },
    hofSection: {
      title: t("titleHof"),
      description: t("descriptionHof"),
    //   image: "/static/images/hof.jpg",
    },
  };
}
