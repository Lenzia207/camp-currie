"use client";
import React, { useState } from "react";
import { ImageGalleryFarmArea } from "../types/farm-types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { theme } from "@/config/theme";
import ArrowButton from "./ImageGalleryList/ArrowButton";
import GalleryList from "./ImageGalleryList/GalleryList";
import ImageGallery from "./ImageGallery";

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
  );
}
