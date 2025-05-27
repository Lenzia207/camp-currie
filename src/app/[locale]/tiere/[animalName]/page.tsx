import { withStaticGeneration } from "@/config/static-config";
import { fetchAnimalsPageData } from "../data/fetch-data-animals";
import AnimalScreen from "./AnimalScreen";
import { LocaleSlugParams } from "@/i18n/local-params";

const AnimalPage = async ({ params }: LocaleSlugParams) => {
  const { locale, slug } = await params;
  const animalData = await fetchAnimalsPageData(locale);

  // Find the specific animal using the generated slug
  const animal = animalData.animalsSection.animals.find((a) => a.slug === slug);

  if (!animal) {
    console.log("No animal found for slug:", slug);
    return <div>Animal-Breed not found</div>;
  }

  return <AnimalScreen locale={locale} data={animal} />;
};

export default withStaticGeneration(AnimalPage);
