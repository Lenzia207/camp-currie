"use client";
import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React, { useState } from "react";
import type { ImageGalleryCategory, ImageGallerySection } from "../types/home-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface GallerySectionProps {
  title: string;
  categories: ImageGalleryCategory[];
}

export default function ImageGallerySection({title, categories }: GallerySectionProps) {
  const [selected, setSelected] = useState<string>("Alle");
  const galleryCatgories = categories.map((cat) => cat.categoryName);

  // Get categories from the data. Adding 'new Set' to remove duplicates
  const allCategories = [
    "Alle",
    ...new Set(categories.map((cat) => cat.categoryName)),
  ];

  const filteredPhotos =
    selected === "Alle"
      ? galleryCatgories ?? []
      : (galleryCatgories ?? []).filter((photo) => photo === selected);

  return (
    <SectionWrapper pageTitle={title}>
      <div className="flex justify-center gap-5 mb-8">
        {allCategories.map((cat) => (
          <AppButton
            variant="tag"
            text={cat}
            key={cat}
            onClick={() => setSelected(cat)}
            className={`${
              selected === cat
                ? "bg-primary text-white"
                : "bg-background text-primary"
            }`}
          >
            {cat}
          </AppButton>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        {filteredPhotos.map((photo, id) => (
          <div
            key={id}
            className="bg-gray-300 rounded-lg aspect-square flex items-center justify-center"
          >
            {/* Später: <img src={photo.image} alt={photo.description} className="object-cover w-full h-full rounded-lg" /> */}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
