import { ImageAnimal } from "../types/animals-types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import ImageSlider from "@/components/ImageSlider/ImageSlider";

interface GallerySectionProps {
  title: string;
  imageAnimals: ImageAnimal[];
}

export default function GallerySection({
  title,
  imageAnimals = [],
}: GallerySectionProps) {
  return (
    <div>
      <div className="flex justify-center">
        <TitleHeader title={title} />
      </div>

      <div className="pb-10">
        <ImageSlider
          type={"gallery"}
          sliderImages={imageAnimals.map((animal) => ({
            src: animal.image,
            alt: animal.description,
          }))}
        />
      </div>
    </div>
  );
}
