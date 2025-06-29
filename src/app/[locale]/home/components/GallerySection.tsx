"use client";
import React, { useState } from "react";
import type { ImageGalleryCategory } from "../types/home-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import CategoryFilter from "@/components/Filters/CategoryFilter";
import Image from "next/image";
import { useFullScreenModal } from "@/components/ImageSwiper/FullScreenModal/hooks/useFullScreenModal";
import FullScreenModal from "@/components/ImageSwiper/FullScreenModal/FullScreenModal";
import HoverOverlayImage from "@/components/ImageSwiper/FullScreenModal/ui/HoverOverlayImage";

interface GallerySectionProps {
  title: string;
  categories: ImageGalleryCategory[];
}

export default function GallerySection({
  title,
  categories,
}: GallerySectionProps) {
  const [filteredCategories, setFilteredCategories] =
    useState<ImageGalleryCategory[]>(categories);

  // Extract images from filtered categories for the modal
  const images = filteredCategories.map((cat) => cat.image);

  const {
    isOpen,
    activeIdx,
    openFullscreen,
    closeFullscreen,
    goToPrevious,
    goToNext,
  } = useFullScreenModal({ images });

  return (
    <SectionWrapper title={title} bg="bg-white">
      <CategoryFilter
        items={categories}
        getCategory={(cat) => cat.categoryName}
        onFilterChange={setFilteredCategories}
        defaultCategory="Alle"
        bgTag="bg-background"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        {filteredCategories.map((category, idx) => (
          <div
            key={`${category.categoryName}-${idx}`}
            className="relative rounded-lg aspect-square overflow-hidden"
          >
            <div
              className="cursor-pointer group"
              onClick={() => openFullscreen(idx)}
            >
              <Image
                onClick={() => openFullscreen(idx)}
                src={category.image}
                alt={category.description}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover w-full h-full rounded-lg"
              />
              {/* Hover overlay with Icon*/}
              <HoverOverlayImage iconName="ScanSearch" />
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Modal */}
      <FullScreenModal
        isOpen={isOpen}
        onClose={closeFullscreen}
        images={images}
        currentIndex={activeIdx}
        onPrevious={goToPrevious}
        onNext={goToNext}
      />
    </SectionWrapper>
  );
}
