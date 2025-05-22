"use client";
import React, { createRef, useMemo } from "react";
import { ImageGalleryFarmArea } from "../types/farm-types";

interface ImageGalleryListProps {
  items: ImageGalleryFarmArea[];
}

export default function ImageGalleryList({ items }: ImageGalleryListProps) {
  // const itemRefs = useMemo(
  //   () => items.map(() => createRef<HTMLDivElement>()),
  //   [items]
  // );

  // const scrollTo = (idx: number) => {
  //   const ref = itemRefs[idx].current;
  //   if (ref) ref.scrollIntoView({ behavior: "smooth" });
  // };

  if (!items || items.length === 0) {
    return <div>No gallery data available</div>;
  }

  return (
    <div className="flex h-screen">
      {/* Left column: scrollable image containers */}
      <div className="w-2/3 overflow-y-auto bg-gray-100">
        {items.map((item, idx) => (
          <div
            key={idx}
            // ref={itemRefs[idx]}
            className="h-screen flex items-center justify-center"
          >
            {item.areaImages.map((image, imgIdx) => (
              <div key={imgIdx} className="flex flex-col items-center">
                <img
                  src={image.image}
                  alt={image.description}
                  className="max-h-96 object-cover mb-4"
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Right column: navigation buttons */}
      <div className="w-1/3 overflow-y-auto p-6 space-y-4 bg-white">
        {items.map((item, idx) => (
          <button
            key={idx}
            // onClick={() => scrollTo(idx)}
            className="block w-full text-left p-4 rounded-lg shadow hover:bg-gray-50 transition"
          >
            <h3 className="font-extrabold text-xl mb-1">{item.title}</h3>
            <p className="text-sm text-gray-600 truncate">{item.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}