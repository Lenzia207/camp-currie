import ImageSlider from "@/components/ImageSlider/ImageSlider";

interface HeaderImageSliderProps {
  readonly headerText: string; 
  readonly sliderImages: { src: string; alt: string }[];
}

export default function HeaderImageSlider({
  headerText,sliderImages
}: HeaderImageSliderProps) {
  return (
    <div className="relative">
      <div className="opacity-50 ">
        <ImageSlider sliderImages={sliderImages} type="carousel" />
      </div>
      <h1 className="absolute inset-0 flex items-center justify-center  bg-black opacity-40 text-white text-6xl font-bold">
        {headerText}
      </h1>
    </div>
  );
}
