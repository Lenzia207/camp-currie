import React from "react";
import { theme } from "@/config/theme";

interface OverlayScreenProps {
  title: string;
  cards: Array<{
    name: string;
    description: string;
    image: string;
  }>;
}

export default function OverlayScreen({ title, cards }: OverlayScreenProps) {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      {/* Title Section */}
      <div className="container mx-auto mb-12 text-center">
        <h1 className="mb-8" style={theme.font.titleLarge}>
          Unsere {title}
        </h1>
      </div>

      {/* Grid Layout */}
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg transform transition-all duration-300 hover:scale-105"
            >
              {/* Image Section */}
              {card.image && (
                <div className="h-48 bg-gray-200">
                  <img
                    src={card.image}
                    alt={card.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Content Section */}
              <div className="p-6">
                <h3
                  className="text-black mb-4 text-center"
                  style={theme.font.titleMedium}
                >
                  {card.name}
                </h3>
                <p
                  className="text-black text-justify"
                  style={theme.font.paragraphLight}
                >
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
