import { theme } from "@/config/theme";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ArrowButton from "./ImageGalleryList/ArrowButton";
import { FarmAreaImages, ImageGalleryFarmArea } from "../types/farm-types";

interface ImageGalleryProps {
  selectedItem: ImageGalleryFarmArea;
  currentImageIndex: number;
  currentImage: FarmAreaImages;
  hasMultipleImages: boolean;
  prevImage: () => void;
  nextImage: () => void;
}

export default function ImageGallery({
  selectedItem,
  currentImageIndex,
  currentImage,
  hasMultipleImages,
  prevImage,
  nextImage,
}: ImageGalleryProps) {
  return (
    <div className="w-full lg:w-2/3 bg-white p-8 rounded-l-xl">
      <h2 className="mb-4" style={theme.font.titleMedium}>
        {selectedItem.title}
      </h2>
      <p className="text-black mb-8" style={theme.font.paragraphLight}>
        {selectedItem.description}
      </p>
      <div className="relative">
        <div className="aspect-[16/9] w-full relative">
          <img
            src={currentImage.image}
            alt={currentImage.description}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
          {hasMultipleImages && (
            <>
              <ArrowButton direction="left" onClick={prevImage} />
              <ArrowButton direction="right" onClick={nextImage} />
            </>
          )}
        </div>
        <div className="flex justify-between items-center mt-4">
          <p style={theme.font.paragraphLight}>{currentImage.description}</p>
          {hasMultipleImages && (
            <span className="text-sm text-gray-500">
              {currentImageIndex + 1} / {selectedItem.areaImages.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
