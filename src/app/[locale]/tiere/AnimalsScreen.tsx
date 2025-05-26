import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { AnimalsPageData } from "./types/animals-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import AppCard from "@/components/Cards/AppCards";
import Link from "next/link";
import ImageSlider from "@/components/ImageSlider/ImageSlider";
import { theme } from "@/config/theme";
import AppButton from "@/components/ui/Buttons/AppButton";
import BlobImage from "@/components/ui/BlobImage/BlobImage";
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
