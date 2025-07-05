import HeaderBanner from "@/components/Banner/HeaderBanner";
import { Animal, Breed } from "../../types/animals-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import InfoSection from "@/app/[locale]/ueber-uns/components/InfoSection";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import Divider from "@/components/ui/Divider/Divider";
import { theme } from "@/config/theme";
import AppCard from "@/components/Cards/AppCards";
import Link from "next/link";
import AppBanner from "../../../../../components/Banner/AppBanner";

interface BreedDetailScreenProps {
  data: Breed;
  animalData: Animal;
  hrefOtherBreed: string;
  navigateContactForm: string;
}

export default function BreedDetailScreen({
  data,
  animalData,
  hrefOtherBreed,
  navigateContactForm
}: BreedDetailScreenProps) {
  const attributesList = data.attributes.list.map((item) => item);

  // Filter out the current breed to show only other breeds
  const otherBreeds = animalData.breeds.filter(
    (breed) => breed.slug !== data.slug
  );

  return (
    <div>
      <HeaderBanner title={data.name} headerImage={data.image} />
      <DescriptionOverview description={data.description ?? "No Description"} />

      <div className="px-6 lg:px-20">
        <InfoSection
          iconName={"Heart"}
          title={data.attributes.title}
          descriptionType="list"
          description={attributesList}
        />
        {data.shop && (
          <div>
            <div className="flex flex-col items-center justify-center lg:pt-10 pb-10 lg:pb-20">
              <TitleHeader title={data.shop.orderTitle} />
              <p className="paragraph-sm lg:paragraph text-black text-center">
                {data.shop.orderDescription}
              </p>
            </div>

            <div className="flex items-center justify-center gap-10 pb-10 lg:pb-20">
              {data.shop.products.map((product, index) => (
                <Link href={navigateContactForm} key={index}>
                  <AppCard
                    key={index}
                    variant="shop"
                    image={product.image}
                    title={data.name}
                    product={product.name}
                    badgeText={product.orderType}
                    price={product.price.toFixed(2)}
                  />
                </Link>
              ))}
            </div>
            <Divider />
          </div>
        )}
        <TitleHeader title={`Weitere ${animalData.name}-Rassen`} />
      </div>
      <div className="py-6 lg:py-20">

      <AppBanner data={otherBreeds} href={hrefOtherBreed} />
      </div>
    </div>
  );
}
