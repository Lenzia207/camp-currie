"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

interface ImageDiashowProps {
  images: string[] | null;
  className?: string | null;
}

export default function ImageDiashow({ images, className }: ImageDiashowProps) {
  return (
    <Swiper
      loop
      effect={"fade"}
      fadeEffect={{ crossFade: true }}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      modules={[Autoplay, EffectFade]}
      className={`w-full h-full relative items-center justify-center ${className}`}
    >
      {images?.map((image: string, index) => (
        <SwiperSlide key={index} className="w-full">
          <div className="relative w-full h-0 pb-[75%] sm:pb-[66%] md:pb-[75%] ">
            <Image
              src={image}
              alt={image.toString()}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 80vw, (max-width: 1024px) 50vw, 40vw"
              priority={index === 0}
              className="rounded-xl sm:rounded-2xl md:rounded-3xl w-full h-full object-cover"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
