"use client";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { homeImages } from "./data/Images";
import CarouselSlider from "./SliderTypes/CarouselSlider";

export type SliderType = 'carousel' | 'gallery';

interface ImageSliderProps {
 readonly type?: "carousel" | "gallery";
 readonly sliderImages: { src: string; alt: string }[];
}

export default function ImageSlider({type, sliderImages = []}: ImageSliderProps) {

    if (type === 'carousel') {
        return (
            <CarouselSlider images={sliderImages} />
        );
    }
    
    return (
        <CarouselSlider images={homeImages} />
    )
}

// interface ImageSliderProps {
//  readonly type: "carousel" | "gallery";
// }
// export default function ImageSlider({ type = "carousel" }: ImageSliderProps) {
//   return (
//     <section className="">
    
//         <Swiper
//           pagination={{ type: "bullets" }}
//           modules={[Navigation, Pagination]}
//         >
//           {homeImages.map((image, index) => (
//             <SwiperSlide key={index}>
//               <div>
//                 <img
//                   src={image.src}
//                   alt={image.alt}
//                   className="block h-[60vh] w-full object-cover"
//                 />
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
   
//     </section>
//   );
// }
