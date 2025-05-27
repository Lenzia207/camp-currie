import { withStaticGeneration } from "@/config/static-config";
import { fetchAnimalsPageData } from "../data/fetch-data-animals";
import AnimalScreen from "./AnimalScreen";

interface AnimalPageProps {
  params: {
    locale: string;
    animalName: string;
  };
}

const AnimalPage = async ({ params }: AnimalPageProps) =>{
  const { locale, animalName } = await params;
  const animalData = await fetchAnimalsPageData(locale);

  // Find the specific animal using the generated slug
  const animal = animalData.animalsSection.animals.find(
    (a) => a.animalNameSlug === animalName
  );

  if (!animal) {
    return <div>Animal-Breed not found</div>;
  }

  return (
   
   <AnimalScreen locale={locale} data={animal} />
   
  );
}

export default withStaticGeneration(AnimalPage);