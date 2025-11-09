// import PageWrapper from "@/components/PageWrapper";
// import { fetchAnimalsPageData } from "../../data/fetch-data-animals";
// import BreedDetailScreen from "./BreedDetailScreen";
// import { withStaticGeneration } from "@/config/static-config";
// import { LocaleAnimalBreedParams } from "@/i18n/local-params";
// import { pageRoutes, subjectOptions } from "@/config/page-routes";

// const BreedDetailPage = async (props: LocaleAnimalBreedParams) => {
//   const { locale, slugAnimalBreed } = await props.params;
//   const breedData = await fetchAnimalsPageData(locale);

//   // Find the specific breed and its parent animal
//   const animal = breedData.animalsSection.animals.find((animal) =>
//     animal.breeds.some((breed) => breed.slug === slugAnimalBreed)
//   );
//   const breed = animal?.breeds.find((breed) => breed.slug === slugAnimalBreed);
//   const hrefOtherBreed = animal
//     ? pageRoutes.animal(locale, animal!.animalNameSlug)
//     : "";

//   if (!breed || !animal) {
//     return <div>Animal-Breed Details Data not found</div>;
//   }

//   return (
//     <PageWrapper
//       locale={locale}
//       pageContent={
//         <BreedDetailScreen
//           data={breed}
//           animalData={animal}
//           hrefOtherBreed={hrefOtherBreed}
//           navigateContactForm={`${pageRoutes.contactForm(locale)}${
//             subjectOptions.farm
//           }`}
//         />
//       }
//     />
//   );
// };

// export default withStaticGeneration(BreedDetailPage);
