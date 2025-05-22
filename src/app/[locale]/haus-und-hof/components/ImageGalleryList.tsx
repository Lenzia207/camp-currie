"use client";
import React, { useState } from "react";
import { ImageGalleryFarmArea } from "../types/farm-types";

interface ImageGalleryListProps {
  items: ImageGalleryFarmArea[];
}

export default function ImageGalleryList({ items }: ImageGalleryListProps) {
  const [selectedArea, setSelectedArea] = useState(0);

  if (!items || items.length === 0) {
    return <div>No gallery data available</div>;
  }

  const selectedItem = items[selectedArea];

  return (
    <div className="flex flex-col lg:flex-row min-h-[600px] my-12 mx-4 lg:mx-8 gap-8">
      {/* Left side: Image gallery */}
      <div className="w-full lg:w-2/3 bg-gray-100 rounded-xl p-8">
        <h2 className="text-2xl font-bold mb-4">{selectedItem.title}</h2>
        <p className="text-gray-600 mb-8">{selectedItem.description}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedItem.areaImages.map((image, imgIdx) => (
            <div key={imgIdx} className="flex flex-col gap-2">
              <img
                src={image.image}
                alt={image.description}
                className="w-full h-64 object-cover rounded-lg shadow-md transition-transform hover:scale-[1.02]"
              />
              <p className="text-sm text-gray-500">{image.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right side: Navigation */}
      <div className="w-full lg:w-1/3 flex flex-col gap-4 p-6 bg-white rounded-xl shadow-sm">
        <h3 className="text-xl font-semibold mb-4">Areas</h3>
        {items.map((item, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedArea(idx)}
            className={`w-full text-left p-4 rounded-lg transition-colors ${
              selectedArea === idx
                ? "bg-primary text-white"
                : "hover:bg-gray-100"
            }`}
          >
            <h4 className="font-medium">{item.title}</h4>
            <p className="text-sm opacity-80 line-clamp-2">{item.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}