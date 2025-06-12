import ImageSwiper from "@/components/ImageSwiper/AppSwiper";
import { ImageAnimal } from "../types/animals-types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";

interface GallerySectionProps {
  title: string;
  imageAnimals: string[];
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
        <ImageSwiper
          variant={"gallery"}
          images={imageAnimals}
        />
      </div>
    </div>
  );
}
