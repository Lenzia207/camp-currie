"use client";
import {
  Autoplay,
  EffectFade,
  FreeMode,
  Navigation,
  Pagination,
  Thumbs,
} from "swiper/modules";
import { Swiper as SwiperCore } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Image from "next/image";
import { useState } from "react";
import FullScreenModal from "../FullScreenModal/FullScreenModal";
import { useFullScreenModal } from "../FullScreenModal/hooks/useFullScreenModal";
import HoverOverlayImage from "../../ui/Images/HoverOverlayImage";

interface GallerySliderProps {
  images: string[];
  showThumbnails?: boolean;
}

export default function GallerySlider({
  images,
  showThumbnails = true,
}: GallerySliderProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperCore | null>(null);
  const [mainSwiper, setMainSwiper] = useState<SwiperCore | null>(null);

  const {
    isOpen,
    activeIdx,
    openFullscreen,
    closeFullscreen,
    goToPrevious,
    goToNext,
    setActiveIdx,
  } = useFullScreenModal({ images, mainSwiper });

  return (
    <section className="mx-auto px-4">
      <Swiper
        loop
        navigation
        spaceBetween={30}
        effect={"fade"}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        modules={[
          Navigation,
          Pagination,
          Autoplay,
          FreeMode,
          Thumbs,
          EffectFade,
        ]}
        autoplay={{ delay: 3500 }}
        onSwiper={setMainSwiper}
        onSlideChange={(swiper) => {
          setActiveIdx(swiper.realIndex);
        }}
        className="h-80 lg:h-[600px] rounded-lg"
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div
              className="relative cursor-pointer group"
              onClick={() => openFullscreen(index)}
            >
              <Image
                src={image}
                alt={image.toString()}
                height={1080}
                width={720}
                className="block h-80 lg:h-[600px] w-full object-cover rounded-lg"
              />
              {/* Fullscreen indicator overlay */}
              <HoverOverlayImage iconName="ScanSearch" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* Thumbnail */}
      {showThumbnails && (
        <div className="hidden lg:block">
          <Swiper
            onSwiper={setThumbsSwiper}
            loop={true}
            spaceBetween={12}
            slidesPerView={7}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="thumbs mt-3 h-16 w-full rounded-lg"
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <button className="flex h-full w-full items-center justify-center hover:opacity-80 transition-opacity">
                  <Image
                    src={image}
                    alt={image.toString()}
                    height={1080}
                    width={720}
                    className="block h-full w-full object-cover rounded-lg"
                  />
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
      {/* Fullscreen Modal */}
      <FullScreenModal
        isOpen={isOpen}
        onClose={closeFullscreen}
        images={images}
        currentIndex={activeIdx}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
    </section>
  );
}
