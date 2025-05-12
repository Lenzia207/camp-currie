import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React, { useState } from "react";

interface Photo {
  id: string;
  url: string;
  category: string;
}

const categories = ["Alle", "Haus & Hof", "Tiere", "Gemeinschaft"];

// Beispiel-Daten: später durch echte URLs ersetzbar
const photos: Photo[] = [
  { id: "1", url: "", category: "Haus & Hof" },
  { id: "2", url: "", category: "Haus & Hof" },
  { id: "3", url: "", category: "Tiere" },
  { id: "4", url: "", category: "Tiere" },
  { id: "5", url: "", category: "Gemeinschaft" },
  { id: "6", url: "", category: "Gemeinschaft" },
  { id: "7", url: "", category: "Haus & Hof" },
  { id: "8", url: "", category: "Tiere" },
];

export default function PhotoGallerySection() {
  const [selected, setSelected] = useState<string>("Alle");

  const filteredPhotos =
    selected === "Alle"
      ? photos
      : photos.filter((photo) => photo.category === selected);

  return (
    <section className="bg-white text-center p-16 space-y-16">
      <h1 className=" text-black " style={theme.font.titleLarge}>
        Bildergallerie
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
            key={photo.id}
            className="bg-gray-300 rounded-lg aspect-square flex items-center justify-center"
          >
            {/* Später: <img src={photo.url} alt="" className="object-cover w-full h-full rounded-lg" /> */}
          </div>
        ))}
      </div>
    </section>
  );
}
