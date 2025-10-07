"use client";
import React, { useState } from "react";
import { ImageGalleryFarmArea } from "../types/farm-types";
import GalleryList from "./ImageGalleryList/GalleryList";
import ImageGallery from "./ImageGallery";
import ImageGalleryListMobile from "./ImageGalleryListMobile";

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
      <ImageGalleryListMobile
        items={items}
        currentImageIndex={currentImageIndex}
        currentImage={currentImage}
        hasMultipleImages={hasMultipleImages}
        selectedArea={selectedArea}
        setCurrentImageIndex={setCurrentImageIndex}
        setSelectedArea={setSelectedArea}
        prevImage={prevImage}
        nextImage={nextImage}
      />
    </div>
  );
}
