import OverlayScreen from "@/components/Overlay/OverlayScreen";
import { fetchAnimalsPageData } from "../data/fetch-data-animals";

interface AnimalPageProps {
  params: {
    locale: string;
    animalName: string;
  };
}

export default async function AnimalPage({ params }: AnimalPageProps) {
  const { locale, animalName } = await params;
  const animalData = await fetchAnimalsPageData(locale);
  
    // Find the specific animal using the generated slug
  const animal = animalData.animalsSection.animals.find(
    (a) => a.animalNameSlug === animalName
  );
  
  if (!animal) {
    return <div>Animal not found</div>;
  }

  return (
    <OverlayScreen
      title={animal.name}
      cards={animal.breeds}
    />
  );
}
