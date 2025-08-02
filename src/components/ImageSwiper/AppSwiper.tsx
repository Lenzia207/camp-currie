import CarouselSlider from "./SwiperTypes/CarouselSlider";
import GallerySlider from "./SwiperTypes/GallerySlider";
import ImageDiashow from "./SwiperTypes/ImageDiashow";

type GallerySliderProps = {
  variant: "gallery";
  showThumbnails?: boolean;
  images: string[];
};

type CarouselSliderProps = {
  variant: "carousel";
  images: string[];
};

type DiashowProps = {
  variant: "diashow";
  images: string[] | null;
  className?: string;
};

type ImageSwiperProps = CarouselSliderProps | GallerySliderProps | DiashowProps;

export default function AppSwiper(props: ImageSwiperProps) {
  switch (props.variant) {
    case "carousel":
      return <CarouselSlider {...props} />;
    case "gallery":
      return <GallerySlider {...props} />;
    case "diashow":
      return <ImageDiashow {...props} />;

    default:
      return null;
  }
}
