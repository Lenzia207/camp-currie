import PageWrapper from "@/components/PageWrapper";
import { fetchAnimalsPageData } from "../../data/fetch-data-animals";
import BreedDetailScreen from "./BreedDetailScreen";
import { withStaticGeneration } from "@/config/static-config";
import { LocaleSlugParams } from "@/i18n/local-params";

const BreedDetailPage = async (props: LocaleSlugParams) => {
  const { locale, slug } = await props.params;
  const breedData = await fetchAnimalsPageData(locale);

  // Find the specific breed and its parent animal
  const animal = breedData.animalsSection.animals.find((animal) =>
    animal.breeds.some((breed) => breed.slug === slug)
  );
  const breed = animal?.breeds.find((breed) => breed.slug === slug);
  const hrefOtherBreed = `/${locale}/tiere/${animal?.slug}/`;

  if (!breed || !animal) {
    return <div>Animal-Breed Details Data not found</div>;
  }

  return (
    <PageWrapper
      locale={locale}
      pageContent={
        <BreedDetailScreen
          data={breed}
          animalData={animal}
          hrefOtherBreed={hrefOtherBreed}
        />
      }
    />
  );
};

export default withStaticGeneration(BreedDetailPage);
