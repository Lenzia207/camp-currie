import { HomePageData } from "../types/home-types";
import { getTranslations } from "next-intl/server";

/*
 * Fetches the translation data for the home page.
 */
export async function fetchTranslationHomePageData(): Promise<HomePageData> {
  const home = await getTranslations("HomePage");
  const faq = await getTranslations("FAQ");

  // IDs of all cards in the about section
  // This should be replaced with a dynamic fetch from the backend or a config file
  const cardIds = ["1", "2", "3"];

  const faqIds = ["1", "2", "3", "4"];

  const imageGalleryCategory = [
   "1", "2", "3", "4", "5"
  ];

  return {
    aboutSection: {
      title: home("aboutUsTitle"),
      description: home("aboutUsDescription"),
      cards: cardIds.map((id) => ({
        id,
        title: home(`aboutCards.${id}.title`),
        description: home(`aboutCards.${id}.description`),
        icon: home(`aboutCards.${id}.icon`),
      })),
    },
    hofSection: {
      title: home("titleHof"),
      description: home("descriptionHof"),
      //   video: "/static/images/hof.jpg",
    },
    animalSection: {
      title: home("titleAnimal"),
      description: home("descriptionAnimal"),
      // video: "/static/images/animal.jpg",
    },
    communitySection: {
      title: home("titleCommunity"),
      subTitle: home("subTitleCommunity"),
      description: home("descriptionCommunity"),
      callToActionText: home("callToActionText"),
      callToActionButton: home("callToActionButton"),
      // video: "/static/images/communityAnimation.gif",
    },
    imageGallerySection: {
      title: home("titleImageGallery"),
      category: imageGalleryCategory.map((id) => ({ 
        id,
        image: home(`imageGalleryCategory.${id}.image`),
        categoryName: home(`imageGalleryCategory.${id}.categoryName`),
      })),
    },
    faqSection: {
      title: faq("titleFAQ"),
      questions: faqIds.map((id) => ({
        id,
        question: faq(`questions.${id}.question`),
        answer: faq(`questions.${id}.answer`),
      })),
    },
  };
}
