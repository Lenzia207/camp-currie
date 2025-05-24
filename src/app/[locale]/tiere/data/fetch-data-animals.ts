import { generateSlug } from "../../news/utils/slug-generator";
import { AnimalsPageData, Animal } from "../types/animals-types";

export async function fetchAnimalsPageData(locale: string): Promise<AnimalsPageData> {
  const animalsData = await import(`../../../../../messages/${locale}/animals.json`);
  const data = animalsData.default.AnimalsPage;

  // Generate animalName-slugs for each animal
  const animalsWithSlugs = data.animalsSection.animals.map((animal: Animal) => ({
    ...animal,
    animalNameSlug: generateSlug(animal.name),
  }));

  return {
    ...data,
    animalsSection: {
      ...data.animalsSection,
      animals: animalsWithSlugs,
    },
  };
}