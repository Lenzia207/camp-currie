import AppCard from "@/components/Cards/AppCards";
import { Animal } from "../types/animals-types";
import { pageRoutes } from "@/config/page-routes";

interface AnimalListSectionProps {
  animals: Animal[];
  locale: string;
}

export default function AnimalListSection({
  animals,
  locale,
}: AnimalListSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center lg:justify-items-stretch gap-6 px-6 lg:px-20 ">
      {animals.map((animal, id) => {
        const breedList = (
          <div className="flex flex-col items-center gap-2">
            {animal.breeds.map((breed, index) => (
              <span key={index} className="text-black">
                {breed.name}
              </span>
            ))}
          </div>
        );

        const slugBreedDetailPage = pageRoutes.animal(
          locale,
          animal.animalNameSlug
        );

        return (
          <AppCard
            variant="image"
            href={slugBreedDetailPage}
            key={id}
            image={animal.image}
            title={animal.name}
            description={breedList}
          />
        );
      })}
    </div>
  );
}
// export default function AnimalListSection({
//   animals,
//   locale,
// }: AnimalListSectionProps) {
//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center lg:justify-items-stretch gap-6 px-6 lg:px-20 ">
//       {animals.map((animal, id) => {
//         const breedList = (
//           <div className="flex flex-col items-center gap-2">
//             {animal.breeds.map((breed, index) => (
//               <span key={index} className="text-black">
//                 {breed.name}
//               </span>
//             ))}
//           </div>
//         );

//         const slugBreedDetailPage = pageRoutes.animal(
//           locale,
//           animal.animalNameSlug
//         );

//         return (
//           <AppCard
//             variant="image"
//             href={slugBreedDetailPage}
//             key={id}
//             image={animal.image}
//             title={animal.name}
//             description={breedList}
//           />
//         );
//       })}
//     </div>
//   );
// }
