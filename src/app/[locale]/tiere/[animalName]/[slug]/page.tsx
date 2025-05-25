import PageWrapper from "@/components/PageWrapper";
import { fetchAnimalsPageData } from "../../data/fetch-data-animals";
import BreedDetailScreen from "./BreedDetailScreen";

interface BreedDetailPageProps {
  params: {
    locale: string;
    slug: string;
  };
}

export default async function BreedDetailPage({
  params,
}: BreedDetailPageProps) {
  const { locale, slug } = await params;
  const breedData = await fetchAnimalsPageData(locale);

  // Find the specific breed and its parent animal
  const animal = breedData.animalsSection.animals.find((animal) =>
    animal.breeds.some((breed) => breed.slug === slug)
  );
  const breed = animal?.breeds.find((breed) => breed.slug === slug);
  const hrefOtherBreed = `/${locale}/tiere/${animal?.animalNameSlug}/`;

  if (!breed || !animal) {
    return <div>Animal-Breed Details Data not found</div>;
  }

  return (
    <PageWrapper
      locale={locale}
      pageContent={<BreedDetailScreen data={breed} animalData={animal} hrefOtherBreed={hrefOtherBreed} />}
    />
  );
}
