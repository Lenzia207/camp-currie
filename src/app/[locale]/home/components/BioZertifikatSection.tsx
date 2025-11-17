"use client";
import React from "react";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import Image from "next/image";
import { useFullScreenModal } from "@/components/ImageSwiper/FullScreenModal/hooks/useFullScreenModal";
import FullScreenModal from "@/components/ImageSwiper/FullScreenModal/FullScreenModal";
import HoverOverlayImage from "@/components/ui/Images/HoverOverlayImage";

interface CcPartnerSectionProps {
  title: string;
  imageLogo: string;
  imageCertificate: string;
}

export default function CcPartnerSection({
  title,
  imageLogo,
  imageCertificate,
}: CcPartnerSectionProps) {
  const {
    isOpen,
    activeIdx,
    openFullscreen,
    closeFullscreen,
    goToPrevious,
    goToNext,
  } = useFullScreenModal({ images: [imageLogo, imageCertificate] });

  if (!imageCertificate) return null;

  return (
    <div className="bg-white py-2 lg:py-4 pb-8 lg:pb-10">
      <TitleHeader title={title} centred />

      <div className="flex justify-center items-center px-4">
        <div
          className="relative cursor-pointer group max-w-2xl w-full transition-transform duration-300 hover:-translate-y-2 active:scale-95"
          onClick={() => openFullscreen(0)}
        >
          <Image
            src={imageLogo}
            alt={title}
            width={400}
            height={200}
            className="rounded-lg mx-auto"
          />
          {/* Hover overlay with Icon */}
          <HoverOverlayImage iconName="ScanSearch" />

          {/* Mobile tap hint - visible only on small screens */}
          <div className="absolute bottom-2 right-2 bg-black/70 text-white rounded-full p-2 lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      <FullScreenModal
        isOpen={isOpen}
        onClose={closeFullscreen}
        images={[imageCertificate]}
        currentIndex={activeIdx}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
    </div>
  );
}
