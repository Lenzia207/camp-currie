import {
  headerImageContainer,
  headerSubTextDiv,
  headerTextContainer,
  headerTextDiv,
  imageSliderContainer,
} from "./HeaderImageSliderUI";
import ImageSwiper from "@/components/ImageSwiper/AppSwiper";

interface HeaderImageSliderProps {
  readonly headerText: string;
  readonly headerSubText?: string;
  readonly sliderImages: string[];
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
        <ImageSwiper variant="carousel" images={sliderImages} />
      </div>

      {/* Header Text */}
      <div className={headerTextContainer}>
        <div className={headerTextDiv}>{headerText}</div>
        <div className={headerSubTextDiv}>{headerSubText}</div>
      </div>
    </div>
  );
}
