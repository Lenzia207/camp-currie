import { getTranslations } from "next-intl/server";
import { FarmPageData } from "../types/farm-types";

export async function fetchTranslationFarmPageData(): Promise<FarmPageData> {
  const farm = await getTranslations("FarmPage");
  // Create an array of indices for farm areas (assuming we have 3 areas)
  const farmAreaIndices = [0, 1, 2];
  const areaImagesIndices = [0, 1];
  const bulletPoints = [0, 1, 2, 3, 4, 5, 6, 7];

  return {
    pageTitle: farm("pageTitle"),
    pageDescription: farm("pageDescription"),
    imageGallerySection: {
      farmArea: JSON.parse(farm("farmArea"))
      // farmArea: farmAreaIndices.map((index) => {
      //   return {
      //     title: farm(`farmArea.${index}.title`),
      //     description: farm(`farmArea.${index}.description`),
      //     areaImages: areaImagesIndices.map((imgIndex) => ({
      //       imgIndex,
      //       image: farm(`farmArea.${index}.areaImages.${imgIndex}.image`),
      //       description: farm(`farmArea.${index}.areaImages.${imgIndex}.description`),
      //     })),
      //   };
      // }),
    },

    quickInfoBanner: {
      header: farm("quickInfoBanner.header"),
      columns: bulletPoints.map((index) => {
        return [farm(`quickInfoBanner.bulletList.${index}.bulletPoint`)];
      }),
    },

    hofArealSection: {
      header: farm("hofArealSection.header"),
    },
  };
}
