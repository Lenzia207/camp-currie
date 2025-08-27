import AppCard from "@/components/Cards/AppCards";
import { Animal } from "../types/animals-types";
import { pageRoutes } from "@/config/page-routes";
import { ImageHoverCard } from "@/components/Cards/ImageHoverCard";

interface AnimalListSectionProps {
  animals: Animal[];
  locale: string;
}

export default function AnimalListSection({
  animals,
  locale,
}: AnimalListSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center lg:justify-items-center gap-6 px-6 lg:px-20 items-center">
      {animals.map((animal, id) => {
        const breedList = (
          <div
            className="flex flex-col justify-items-center items-center paragraph-semibold-xs gap-1 p-4"
            key={id}
          >
            {animal.breeds.map((breed, index) => (
              <span key={index} className="text-white justify-items-center">
                {breed.name}
              </span>
            ))}
          </div>
        );

        // const slugBreedDetailPage = pageRoutes.animal(
        //   locale,
        //   animal.animalNameSlug
        // );

        return (
          <AppCard
            key={id}
            variant="imageHover"
            imageUrl={animal.image}
            title={animal.name}
            children={breedList}
          />
        );
      })}
    </div>
  );
}