import { theme } from "@/config/theme";
import React from "react";

interface DetailsOverviewProps {
  title: string;
  bulletList: { bulletPoint: string }[];
}

/**
 * DetailsOverview Component
 * This component displays a title and a list of bullet points in a two-column layout.
 * It is styled with a primary background color and white text.
 */
export default function BulletPointBanner({
  title,
  bulletList,
}: DetailsOverviewProps) {
  if (!title || !bulletList) {
    console.error("BulletPointBanner: title or bulletList is missing");
    return null;
  }
  return (
    <section className="bg-primary text-white py-16 px-4">
      {/* Title */}
      <h2 className="text-center mb-12 title-md-sm lg:title-lg">
        {title}
      </h2>

      {/* Two Columns */}
      <div className="flex justify-center w-full">
        <div className="max-w-5xl lg:mx-auto grid grid-cols-1 md:grid-cols-2 lg:gap-x-80 gap-y-8">
          {bulletList.map((column, colIndex) => (
            <li key={colIndex} className="flex">
              {/* Bullet */}
              <span className="inline-block w-2 lg:w-4 h-2 lg:h-4 mr-2 mt-1.5 lg:mr-4 bg-yellow rounded-full flex-shrink-0" />
             
             {/* Text */}
              <span className="paragraph-sm lg:paragraph-sm lg:paragraph leading-relaxed">
                {column.bulletPoint}
              </span>
            </li>
          ))}
        </div>
      </div>
    </section>
  );
}
