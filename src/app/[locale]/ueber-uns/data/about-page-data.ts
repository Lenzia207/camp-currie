import AboutPage from "../page";
import { AboutPageData } from "../types/types";
import { getTranslations } from "next-intl/server";

/*
 * Fetches the translation data for the home page.
 */
export async function fetchTranslationAboutPageData(): Promise<AboutPageData> {
  const about = await getTranslations("AboutPage");


  // IDs of all cards in the about section
  // This should be replaced with a dynamic fetch from the backend or a config file
  const cardIds = ["1", "2", "3", "4", "5", "6"];

  return {
   pageTitle: about("title"),
   pageDescription: about("description"),
   valueSection: {
    title: about("valueSection.title"),
    description: about("valueSection.description"),
    icon: about("valueSection.icon"),
    cards: cardIds.map((id) => ({
      id,
      title: about(`valueSection.cards.${id}.title`),
      description: about(`valueSection.cards.${id}.description`),
    })),
   },
  };
}
