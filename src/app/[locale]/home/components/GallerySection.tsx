"use client";
import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React, { useState } from "react";
import type { ImageGallerySection } from "../types/home-types";

interface GallerySectionProps {
  data: ImageGallerySection;
}

export default function ImageGallerySection({ data }: GallerySectionProps) {
  const [selected, setSelected] = useState<string>("Alle");
  const galleryCatgories = data.category.map((cat) => cat.categoryName);

  // Get categories from the data. Adding 'new Set' to remove duplicates
  const categories = ["Alle", ...new Set(data.category.map((cat) => cat.categoryName))];

  const filteredPhotos =
    selected === "Alle"
      ? galleryCatgories ?? []
      : (galleryCatgories ?? []).filter((photo) => photo === selected);

  return (
    <section className="bg-white text-center p-16 space-y-16">
      <h1 className=" text-black " style={theme.font.titleLarge}>
        {data.title}
      </h1>

      <div className="flex justify-center gap-5 mb-8">
        {categories.map((cat) => (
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
        {filteredPhotos.map((photo) => (
          <div
            key={photo.indexOf(photo)}
            className="bg-gray-300 rounded-lg aspect-square flex items-center justify-center"
          >
            {/* Später: <img src={photo.image} alt={photo.description} className="object-cover w-full h-full rounded-lg" /> */}
          </div>
        ))}
      </div>
    </section>
  );
}
