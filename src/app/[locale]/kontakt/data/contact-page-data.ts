import { ContactPageData } from "../types/types";
import { getTranslations } from "next-intl/server";

/*
 * Fetches the translation data for the home page.
 */
export async function fetchTranslationContactPageData(): Promise<ContactPageData> {
  const contact = await getTranslations("KontaktPage");

  // IDs of all cards in the about section
  // This should be replaced with a dynamic fetch from the backend or a config file
  const cardIds = ["1", "2", "3"];

  return {
    pageTitle: contact("title"),
    pageDescription: contact("description"),
    contactCards: cardIds.map((id) => {
      const card = {
        id,
        icon: contact(`contactCards.${id}.icon`),
        title: contact(`contactCards.${id}.title`),
        description: contact(`contactCards.${id}.description`),
      };

      try {
        const href = contact(`contactCards.${id}.href`);
        return { ...card, href };
      } catch {
        return card;
      }
    }),
    locationTitle: contact("locationTitle"),
    locationDescription: contact("locationDescription"),
  };
}