import CarouselSlider from "./SliderTypes/CarouselSlider";
import GallerySlider from "./SliderTypes/GallerySlider";

// TODO add gallery slider
interface ImageSliderProps {
  readonly type: "carousel" | "gallery";
  readonly sliderImages: { src: string; alt: string }[];
}

export default function ImageSlider({
  type,
  sliderImages = [],
}: ImageSliderProps) {
  if (type === "carousel") {
    return <CarouselSlider images={sliderImages} />;
  }

  if (type === "gallery") {
    return <GallerySlider images={sliderImages} />;
  }

  return <CarouselSlider images={sliderImages} />;
}
