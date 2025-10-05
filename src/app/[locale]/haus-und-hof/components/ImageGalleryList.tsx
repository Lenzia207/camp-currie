"use client";
import React, { useState } from "react";
import { ImageGalleryFarmArea } from "../types/farm-types";
import GalleryList from "./ImageGalleryList/GalleryList";
import ImageGallery from "./ImageGallery";
import Image from "next/image";
import ArrowButton from "./ImageGalleryList/ArrowButton";
import { theme } from "@/config/theme";

interface ImageGalleryListProps {
  items: ImageGalleryFarmArea[];
}

export default function ImageGalleryList({ items }: ImageGalleryListProps) {
  const [selectedArea, setSelectedArea] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  React.useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedArea]);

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
  const currentImage = selectedItem.areaImages[currentImageIndex];

  return (
    <div>
      {/* Desktop view */}
      <div className="hidden lg:flex flex-row min-h-[600px]">
        {/* Left side: Image gallery */}
        <ImageGallery
          selectedItem={selectedItem}
          currentImageIndex={currentImageIndex}
          currentImage={currentImage}
          hasMultipleImages={hasMultipleImages}
          prevImage={prevImage}
          nextImage={nextImage}
        />
        {/* Right side: Navigation */}
        <GalleryList
          items={items}
          setSelectedArea={setSelectedArea}
          selectedArea={selectedArea}
          setCurrentImageIndex={setCurrentImageIndex}
        />
      </div>

      {/* Mobile view */}
      <div className="lg:hidden flex flex-col gap-6 mb-8">
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`flex flex-col bg-white rounded-xl shadow-sm overflow-hidden mx-2
            `}
          >
            {/* Image */}
            <div className="w-full p-4">
              <h2 className="mb-2 title-md-sm">{item.title}</h2>
              <p className="text-black mb-4 paragraph-light-xs">
                {item.description}
              </p>
              <div className="relative">
                <div className="aspect-[16/9] w-full relative">
                  <Image
                    fill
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
                  <p style={theme.font.paragraphLight}>
                    {currentImage.description}
                  </p>
                  {hasMultipleImages && (
                    <span className="text-sm text-gray-500">
                      {currentImageIndex + 1} / {selectedItem.areaImages.length}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
