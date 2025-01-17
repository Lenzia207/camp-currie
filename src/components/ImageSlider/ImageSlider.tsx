import CarouselSlider from "./SliderTypes/CarouselSlider";

interface ImageSliderProps {
 readonly type: "carousel" | "gallery";
 readonly sliderImages: { src: string; alt: string }[];
}

export default function ImageSlider({type, sliderImages = []}: ImageSliderProps) {

    if (type === 'carousel') {
        return (
            <CarouselSlider images={sliderImages} />
        );
    }
    
    return (
        <CarouselSlider images={sliderImages} />
    )
}