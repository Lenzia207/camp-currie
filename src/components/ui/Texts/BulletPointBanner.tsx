import { theme } from "@/config/theme";
import { log } from "console";
import React from "react";

interface DetailsOverviewProps {
  title: string;
  columns: string[][];
}

/**
 * DetailsOverview Component
 *
 * Zeigt einen Titel und darunter zwei Spalten mit Aufzählungs-Punkten.
 * Jeder Punkt wird mit einer farbigen Kugel als Bullet dargestellt.
 */
export default function BulletPointBanner({
  title,
  columns,
}: DetailsOverviewProps) {
  return (
    <section className="bg-primary text-white py-16 px-4">
      {/* Titel */}
      <h2 className="text-center mb-12" style={theme.font.titleLarge}>
        {title}
      </h2>

      {/* Zwei Spalten */}
      <div className="flex justify-center w-full">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-x-80 gap-y-8">
          {columns.map((column, colIndex) => (
            <li key={colIndex} className="flex">
              {/* Bullet */}
              <span className="inline-block w-4 h-4 mr-4 bg-yellow rounded-full flex-shrink-0" />
              <span className="leading-relaxed" style={theme.font.paragraph}>
                {column}
              </span>
            </li>
          ))}
        </div>
      </div>
    </section>
  );
}
