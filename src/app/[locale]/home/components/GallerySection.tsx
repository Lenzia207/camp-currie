"use client";
import React, { useState } from "react";
import type { ImageGalleryCategory } from "../types/home-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import CategoryFilter from "@/components/Filters/CategoryFilter";
import Image from "next/image";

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
            <Image
              src={category.image}
              alt={category.description}
              fill
              sizes="(max-width: 640px) 100vw, 25vw"
              className="object-cover w-full h-full rounded-lg"
            />
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
