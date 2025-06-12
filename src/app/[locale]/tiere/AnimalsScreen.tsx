import HeaderBanner from "@/components/Banner/HeaderBanner";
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
      <HeaderBanner title={data.title} imageUrl={""} />

      <div className="flex flex-col gap-20 px-20 py-20">
        <DescriptionOverview {...data} />
        <AnimalListSection {...data.animalsSection} locale={locale} />
        <GallerySection {...data.gallerySection} />
      </div>

      <SponsorSection {...data.sponsorSection} />
    </div>
  );
}
