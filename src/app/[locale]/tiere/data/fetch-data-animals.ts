import { generateSlug } from "../../news/utils/slug-generator";
import { AnimalsPageData, Animal, Breed } from "../types/animals-types";
import { cache } from "react";

export const fetchAnimalsPageData = cache(async function (
  locale: string
): Promise<AnimalsPageData> {
  const animalsData = await import(
    `../../../../../messages/${locale}/animals.json`
  );
  const data = animalsData.default.AnimalsPage;
  // Generate slugs for both animals and their breeds
  const animalsWithSlugs = data.animalsSection.animals.map(
    (animal: Animal) => ({
      ...animal,
      animalNameSlug: generateSlug(animal.name),
      breeds: animal.breeds.map((breed: Breed) => ({
        ...breed,
        slug: generateSlug(breed.name),
      })),
    })
  );

  return {
    ...data,
    animalsSection: {
      ...data.animalsSection,
      animals: animalsWithSlugs,
    },
  };
});
