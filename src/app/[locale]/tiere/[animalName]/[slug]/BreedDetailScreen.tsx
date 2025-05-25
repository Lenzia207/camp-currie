import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import { Animal, Breed } from "../../types/animals-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import InfoSection from "@/app/[locale]/ueber-uns/components/InfoSection";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import Divider from "@/components/ui/Divider/Divider";
import { theme } from "@/config/theme";
import AppCard from "@/components/Cards/AppCards";
import Link from "next/link";

interface BreedDetailScreenProps {
  data: Breed;
  animalData: Animal;
  hrefOtherBreed: string;
}

export default function BreedDetailScreen({
  data,
  animalData,
  hrefOtherBreed,
}: BreedDetailScreenProps) {
  const attributesList = data.attributes.list.map((item) => item);

  // Filter out the current breed to show only other breeds
  const otherBreeds = animalData.breeds.filter(
    (breed) => breed.slug !== data.slug
  );

  return (
    <div>
      <HeaderBanner title={data.name} imageUrl={""} className="text-black" />
      <DescriptionOverview description={data.description} />

      <div className="px-20">
        <InfoSection
          title={data.attributes.title}
          descriptionType="list"
          description={attributesList}
          iconName={"Heart"}
        />
        <div className="flex items-center justify-center mb-10">
          <TitleHeader title={"Bestellungen"} />
        </div>{" "}
        <Divider />
        <TitleHeader title={`Weitere ${animalData.name}-Rassen`} fontSize="medium" />
        {/* Display other breeds in a scrollable row */}
          <div className=" overflow-x-auto no-scrollbar">
            <div className="flex gap-6 px-8 pb-16 min-w-max">
              {otherBreeds.map((breed: Breed, index: number) => (
                <Link href={hrefOtherBreed + `${breed?.slug}`} key={index}>
                  <AppCard
                    key={index}
                    variant="image"
                    image={breed.image}
                    title={breed.name}
                    titleSize="small"
                  />
                </Link>
              ))}
       
          </div>
        </div>
      </div>
    </div>
  );
}
