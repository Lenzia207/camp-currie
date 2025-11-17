"use client";
import { useEffect } from "react";
import Image from "next/image";
import ImageCounter from "./components/ImageCounter";
import CloseButton from "./components/CloseButton";
import ArrowButton from "./components/ArrowButtons";
import ThumbnailStrip from "./components/ThumbnailStrip";

interface FullScreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onPrevious: () => void;
  onNext: () => void;
  showThumbnailStrip?: boolean;
}

export default function FullScreenModal({
  isOpen,
  onClose,
  images,
  currentIndex,
  onPrevious,
  onNext,
  showThumbnailStrip = false,
}: FullScreenModalProps) {
  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onPrevious();
      } else if (event.key === "ArrowRight") {
        onNext();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, onPrevious, onNext]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Main Image Container */}
      <div
        className="relative w-full h-full flex items-center justify-center p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <Image
            src={images[currentIndex]}
            alt={`Image ${currentIndex + 1}`}
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Close Button */}
      <CloseButton onClose={onClose} />

      {/* Previous Button */}
      {images.length > 1 && (
        <ArrowButton
          type={"left"}
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
        />
      )}

      {/* Next Button */}
      {images.length > 1 && (
        <ArrowButton
          type={"right"}
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
        />
      )}

      {/* Image Counter */}
      {images.length > 1 && (
        <ImageCounter currentIndex={currentIndex} images={images} />
      )}

      {/* Thumbnail Strip (optional) */}
      {showThumbnailStrip && images.length > 1 && images.length <= 10 && (
        <ThumbnailStrip
          thumbnails={images}
          activeIndex={currentIndex}
          onThumbnailClick={(e) => {
            e.stopPropagation();
          }}
        />
      )}
    </div>
  );
}
