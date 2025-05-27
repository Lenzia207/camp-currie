import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import { AnimalsPageData } from "./types/animals-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import AnimalListSection from "./components/AnimalListSection";
import GallerySection from "./components/GallerySection";
import SponsorSection from "./components/SponsorSection";

interface AnimalsScreenProps {
  data: AnimalsPageData;
  locale: string;
}

export default function AnimalsScreen({ data, locale }: AnimalsScreenProps) {
  return (
    <div>
      <HeaderBanner title={data.title} imageUrl={""} className="text-black" />

      <div className="px-20">
        <DescriptionOverview description={data.description} />
        <AnimalListSection data={data} locale={locale} />
        <GallerySection data={data} />
      </div>

      <SponsorSection data={data} />
    </div>
  );
}
