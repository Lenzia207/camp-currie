"use client";
import { useState } from "react";
import { Swiper as SwiperCore } from "swiper";

interface UseFullScreenModalProps {
  images: string[];
  mainSwiper?: SwiperCore | null;
}

interface UseFullScreenModalReturn {
  isOpen: boolean;
  activeIdx: number;
  openFullscreen: (index: number) => void;
  closeFullscreen: () => void;
  goToPrevious: () => void;
  goToNext: () => void;
  setActiveIdx: (index: number | ((prev: number) => number)) => void;
  setIsOpen: (isOpen: boolean) => void;
}

export function useFullScreenModal({ 
  images, 
  mainSwiper 
}: UseFullScreenModalProps): UseFullScreenModalReturn {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const openFullscreen = (index: number) => {
    setActiveIdx(index);
    setIsOpen(true);
    // Pause autoplay when opening fullscreen
    if (mainSwiper && mainSwiper.autoplay) {
      mainSwiper.autoplay.stop();
    }
  };

  const closeFullscreen = () => {
    setIsOpen(false);
    // Resume autoplay when closing fullscreen
    if (mainSwiper && mainSwiper.autoplay) {
      mainSwiper.autoplay.start();
    }
  };

  const goToPrevious = () => {
    setActiveIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setActiveIdx((prev) => (prev + 1) % images.length);
  };

  return {
    isOpen,
    activeIdx,
    openFullscreen,
    closeFullscreen,
    goToPrevious,
    goToNext,
    setActiveIdx,
    setIsOpen,
  };
}
