import ImageSwiper from "@/components/ImageSwiper/AppSwiper";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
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
    <SectionWrapper title={title}>
      <div className="pb-10">
        <ImageSwiper variant={"gallery"} images={imageAnimals} />
      </div>
    </SectionWrapper>
  );
}
