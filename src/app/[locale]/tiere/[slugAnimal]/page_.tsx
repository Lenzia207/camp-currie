// import { withStaticGeneration } from "@/config/static-config";
// import { fetchAnimalsPageData } from "../data/fetch-data-animals";
// import AnimalScreen from "./AnimalScreen";
// import { LocaleAnimalParams } from "@/i18n/local-params";
// import { notFound } from "next/navigation";
// import { routing } from "@/i18n/routing";

// export async function generateStaticParams() {
//   const params: { locale: string; slugAnimal: string }[] = [];

//   for (const locale of routing.locales) {
//     try {
//       const animalData = await fetchAnimalsPageData(locale);
//       if (animalData.animalsSection?.animals) {
//         for (const animal of animalData.animalsSection.animals) {
//           params.push({
//             locale,
//             slugAnimal: animal.animalNameSlug,
//           });
//         }
//       }
//     } catch (error) {
//       console.warn(`Failed to fetch animal data for locale ${locale}:`, error);
//     }
//   }

//   return params;
// }

// const AnimalPage = async (props : LocaleAnimalParams) => {
//   const { locale, slugAnimal } = await props.params;
//   const animalData = await fetchAnimalsPageData(locale);

//   // Find the specific animal using the generated slug
//   const animal = animalData.animalsSection.animals.find((a) => a.animalNameSlug === slugAnimal);

//   if (!animal) {
//     return notFound();
//   }

//   return <AnimalScreen locale={locale} data={animal} />;
// };

// export default withStaticGeneration(AnimalPage);
