"use client";
import React, { useState } from "react";
import type { ImageGalleryCategory } from "../types/home-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import CategoryFilter from "@/components/ui/Filters/CategoryFilter";

interface GallerySectionProps {
  title: string;
  categories: ImageGalleryCategory[];
}

export default function ImageGallerySection({ title, categories }: GallerySectionProps) {
  const [filteredCategories, setFilteredCategories] = useState<ImageGalleryCategory[]>(categories);

  return (
    <SectionWrapper pageTitle={title}>
      <CategoryFilter
        items={categories}
        getCategory={(cat) => cat.categoryName}
        onFilterChange={setFilteredCategories}
        defaultCategory="Alle"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        {filteredCategories.map((category, idx) => (
          <div
            key={`${category.categoryName}-${idx}`}
            className="bg-gray-300 rounded-lg aspect-square flex items-center justify-center"
          >
            {/* Später: <img src={category.image} alt={category.description} className="object-cover w-full h-full rounded-lg" /> */}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
