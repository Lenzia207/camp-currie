import CarouselSlider from "./SwiperTypes/CarouselSlider";
import ImageDiashow from "./SwiperTypes/ImageDiashow";

type GallerySliderProps = {
  variant: "gallery";
  images: string[];
};

type CarouselSliderProps = {
  variant: "carousel";
  images: string[];
};

type DiashowProps = {
  variant: "diashow";
  images: string[];
  className?: string;
};

type ImageSwiperProps = CarouselSliderProps | GallerySliderProps | DiashowProps;

export default function AppSwiper(props: ImageSwiperProps) {
  switch (props.variant) {
    case "carousel":
      return <CarouselSlider {...props} />;
    case "gallery":
      return <CarouselSlider {...props} />;
    case "diashow":
      return <ImageDiashow {...props} />;

    default:
      return null;
  }
}
