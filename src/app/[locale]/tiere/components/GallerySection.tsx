import AppCard from "@/components/Cards/AppCards";
import Link from "next/link";
import { AnimalsPageData, Breed } from "../types/animals-types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import ImageSlider from "@/components/ImageSlider/ImageSlider";

interface GallerySectionProps {
  data: AnimalsPageData;
}

export default function GallerySection({ data }: GallerySectionProps) {
  return (
    <>
      <div className="flex justify-center">
        <TitleHeader title={data.gallerySection.title} />
      </div>

      <div className="pb-10">
        <ImageSlider
          type={"gallery"}
          sliderImages={data.gallerySection.imageAnimals.map((animal) => ({
            src: animal.image,
            alt: animal.description,
          }))}
        />
      </div>
    </>
  );
}
