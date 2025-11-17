import { theme } from "@/config/theme";
import { FarmAreaImages, ImageGalleryFarmArea } from "../types/farm-types";
import ArrowButton from "./ImageGalleryList/ArrowButton";
import Image from "next/image";
import { useState } from "react";
import FullScreenModal from "@/components/ImageSwiper/FullScreenModal/FullScreenModal";

interface ImageGalleryListMobileProps {
  items: ImageGalleryFarmArea[];
  currentImageIndex: number;
  currentImage: FarmAreaImages;
  hasMultipleImages: boolean;
  selectedArea: number;
  setCurrentImageIndex: (index: number) => void;
  setSelectedArea: (index: number) => void;
  prevImage: () => void;
  nextImage: () => void;
}

export default function ImageGalleryListMobile({
  items,
  currentImageIndex,
  currentImage,
  hasMultipleImages,
  selectedArea,
  setCurrentImageIndex,
  setSelectedArea,
  prevImage,
  nextImage,
}: ImageGalleryListMobileProps) {
  const [isFullScreenOpen, setIsFullScreenOpen] = useState(false);
  const [fullScreenImages, setFullScreenImages] = useState<string[]>([]);
  const [fullScreenCurrentIndex, setFullScreenCurrentIndex] = useState(0);

  const openFullScreen = (areaImages: FarmAreaImages[], startIndex: number) => {
    const imageUrls = areaImages.map((img) => img.image);
    setFullScreenImages(imageUrls);
    setFullScreenCurrentIndex(startIndex);
    setIsFullScreenOpen(true);
  };

  const closeFullScreen = () => {
    setIsFullScreenOpen(false);
  };

  const goToPrevFullScreen = () => {
    setFullScreenCurrentIndex((prev) =>
      prev === 0 ? fullScreenImages.length - 1 : prev - 1
    );
  };

  const goToNextFullScreen = () => {
    setFullScreenCurrentIndex((prev) =>
      prev === fullScreenImages.length - 1 ? 0 : prev + 1
    );
  };
  return (
    <div className="lg:hidden flex flex-col gap-6 mb-8">
      {items.map((item, idx) => {
        // For the selected area, show current image with navigation
        // For other areas, show the first image as a preview
        const isSelected = selectedArea === idx;
        const displayImage = isSelected ? currentImage : item.areaImages[0];
        const displayHasMultipleImages = isSelected
          ? hasMultipleImages
          : item.areaImages.length > 1;
        const displayCurrentIndex = isSelected ? currentImageIndex : 0;

        return (
          <div
            key={idx}
            className={`flex flex-col bg-white rounded-xl shadow-sm overflow-hidden mx-2 ${
              isSelected ? "border-2 border-primary" : ""
            }`}
          >
            {/* Image */}
            <div className="w-full p-4">
              <h2 className="mb-2 title-md-sm">{item.title}</h2>
              <p className="text-black mb-4 paragraph-light-xs">
                {item.description}
              </p>
              <div className="relative">
                <div
                  className="aspect-[16/9] w-full relative cursor-pointer group"
                  onClick={() =>
                    openFullScreen(
                      item.areaImages,
                      isSelected ? currentImageIndex : 0
                    )
                  }
                >
                  <Image
                    fill
                    src={displayImage.image}
                    alt={displayImage.description}
                    className="w-full h-full object-cover rounded-lg shadow-md transition-transform group-hover:scale-[1.02]"
                  />

                  {/* Overlay to indicate clickable */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300 rounded-lg flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white bg-opacity-80 rounded-full p-2">
                      <svg
                        className="w-6 h-6 text-gray-800"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                        />
                      </svg>
                    </div>
                  </div>

                  {isSelected && displayHasMultipleImages && (
                    <>
                      <div onClick={(e) => e.stopPropagation()}>
                        <ArrowButton direction="left" onClick={prevImage} />
                      </div>
                      <div onClick={(e) => e.stopPropagation()}>
                        <ArrowButton direction="right" onClick={nextImage} />
                      </div>
                    </>
                  )}
                </div>
                <div className="flex flex-col justify-between items-center mt-4">
                  <p style={theme.font.paragraphLight}>
                    {displayImage.description}
                  </p>
                  {isSelected && displayHasMultipleImages && (
                    <span className="text-sm text-gray-500">
                      {displayCurrentIndex + 1} / {item.areaImages.length}
                    </span>
                  )}
                </div>
              </div>

              {/* Selection button */}
              <button
                onClick={() => {
                  setCurrentImageIndex(0);
                  setSelectedArea(idx);
                }}
                className={`w-full mt-4 p-3 text-center transition-colors rounded-lg ${
                  isSelected
                    ? "bg-primary text-white"
                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                }`}
              >
                {isSelected
                  ? "Ausgewählt"
                  : item.areaImages.length > 1
                  ? `Alle ${item.areaImages.length} Bilder anzeigen`
                  : "Auswählen"}
              </button>
            </div>
          </div>
        );
      })}

      {/* Full Screen Modal */}
      <FullScreenModal
        isOpen={isFullScreenOpen}
        onClose={closeFullScreen}
        images={fullScreenImages}
        currentIndex={fullScreenCurrentIndex}
        onPrevious={goToPrevFullScreen}
        onNext={goToNextFullScreen}
        showThumbnailStrip={false}
      />
    </div>
  );
}
