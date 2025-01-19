import ImageSlider from "@/components/ImageSlider/ImageSlider";
import {
  headerImageContainer,
  headerSubTextDiv,
  headerTextContainer,
  headerTextDiv,
  imageSliderContainer,
} from "./HeaderImageSliderUI";

interface HeaderImageSliderProps {
  readonly headerText: string;
  readonly headerSubText?: string;
  readonly sliderImages: { src: string; alt: string }[];
}

export default function HeaderImageSlider({
  headerText,
  headerSubText,
  sliderImages,
}: HeaderImageSliderProps) {
  return (
    <div className={headerImageContainer}>
      {/* ImageSlider */}
      <div className={imageSliderContainer}>
        <ImageSlider sliderImages={sliderImages} type="carousel" />
      </div>

      {/* Header Text */}
      <div className={headerTextContainer}>
        <div className={headerTextDiv}>{headerText}</div>
        <div className={headerSubTextDiv}>{headerSubText}</div>
      </div>
    </div>
  );
}
