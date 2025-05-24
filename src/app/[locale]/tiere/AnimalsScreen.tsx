import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { AnimalsPageData } from "./types/animals-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import AppCard from "@/components/Cards/AppCards";
import { theme } from "@/config/theme";
import Link from "next/link";

interface AnimalsScreenProps {
  data: AnimalsPageData;
  locale: string;
}

export default function AnimalsScreen({ data, locale }: AnimalsScreenProps) {
  return (
    <div>
      <HeaderBanner title={data.title} imageUrl={""} className="text-black" />
      <DescriptionOverview description={data.description} />

      <div className="flex flex-row flex-wrap gap-10 justify-center items-stretch ">
        {data.animalsSection.animals.map((animal, id) => {
          const breedList = (
            <div className="flex flex-col items-center gap-2">
              {animal.breeds.map((breed, index) => (
                <span key={index} className="text-black">
                  {breed.name}
                </span>
              ))}
            </div>
          );

          return (
            <Link href={`/${locale}/tiere/${animal.animalNameSlug}`} key={id}>
              <AppCard
                variant="image"
                image={animal.image}
                title={animal.name}
                description={breedList}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
