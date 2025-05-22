"use client";
import React, { useState } from "react";
import { ImageGalleryFarmArea } from "../types/farm-types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { theme } from "@/config/theme";

interface ImageGalleryListProps {
  items: ImageGalleryFarmArea[];
}

export default function ImageGalleryList({ items }: ImageGalleryListProps) {
  const [selectedArea, setSelectedArea] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!items || items.length === 0) {
    return <div>No gallery data available</div>;
  }

  const selectedItem = items[selectedArea];
  // Ensure currentImageIndex is within bounds of current area's images
  const maxImageIndex = selectedItem.areaImages.length - 1;
  if (currentImageIndex > maxImageIndex) {
    setCurrentImageIndex(0);
  }

  const hasMultipleImages = selectedItem.areaImages.length > 1;

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === selectedItem.areaImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? selectedItem.areaImages.length - 1 : prev - 1
    );
  };

  // Reset image index when changing areas
  React.useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedArea]);

  const currentImage = selectedItem.areaImages[currentImageIndex];

  return (
    <div className="flex flex-col lg:flex-row min-h-[600px] my-12 mx-4 lg:mx-8 ">
      {/* Left side: Image gallery */}
      <div className="w-full lg:w-2/3 bg-white p-8">
        <h2 className="mb-4" style={theme.font.titleMedium}>{selectedItem.title}</h2>
        <p className="text-black mb-8" style={theme.font.paragraphLight}>{selectedItem.description}</p>
        <div className="relative">
          <div className="aspect-[16/9] w-full relative">
            <img
              src={currentImage.image}
              alt={currentImage.description}
              className="w-full h-full object-cover rounded-lg shadow-md"
            />
            {hasMultipleImages && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-black hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-black hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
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
      {/* Right side: Navigation */}
      <div className="w-full lg:w-1/3 flex flex-col gap-4 p-6 bg-white shadow-sm">
        {/* <h3 className="mb-4" style={theme.font.titleMedium}>Areas</h3> */}
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentImageIndex(0); // Reset image index first
              setSelectedArea(idx);
            }}
            className={`w-full text-left p-4 rounded-lg transition-colors ${
              selectedArea === idx
                ? "bg-primary text-white"
                : "hover:bg-gray-100"
            }`}
          >
            <h4   style={theme.font.titleMedium}>{item.title}</h4>
            <p className="opacity-80 line-clamp-2" style={theme.font.paragraphLight}>
              {item.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
