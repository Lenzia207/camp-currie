import ImageSlider from "@/components/ImageSlider/ImageSlider";
import { headerImageContainer, headerTextDiv, imageSliderContainer } from "./HeaderImageSliderUI";

interface HeaderImageSliderProps {
  readonly headerText: string; 
  readonly sliderImages: { src: string; alt: string }[];
}

export default function HeaderImageSlider({
  headerText,sliderImages
}: HeaderImageSliderProps) {
  return (
    <div className={headerImageContainer}>
      <div className={imageSliderContainer}>
        <ImageSlider sliderImages={sliderImages} type="carousel" />
      </div>
      <div className={headerTextDiv}>
        {headerText}
      </div>
    </div>
  );
}
