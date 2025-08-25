import HeaderBanner from "@/components/Banner/HeaderBanner";
import { AnimalsPageData } from "./types/animals-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import AnimalListSection from "./components/AnimalListSection";
import GallerySection from "./components/GallerySection";
import SponsorSection from "./components/SponsorSection";
import AnimalProductSection from "./components/AnimalProductSection";

interface AnimalsScreenProps {
  data: AnimalsPageData;
  locale: string;
}

export default function AnimalsScreen({ data, locale }: AnimalsScreenProps) {
  return (
    <div>
      <HeaderBanner {...data} />
      <div className="flex flex-col gap-y-6 bg-white pb-10 lg:pb-20">
        <DescriptionOverview {...data} />
        <AnimalListSection {...data.animalsSection} locale={locale} />
      </div>
      <AnimalProductSection {...data.foodProductsSection} locale={locale} />
      <GallerySection {...data.gallerySection} />
      <SponsorSection {...data.sponsorSection} locale={locale} />
    </div>
  );
}
