import { getIconByName } from "@/app/utils/utils";
import AppSwiper from "@/components/ImageSwiper/AppSwiper";
import { theme } from "@/config/theme";
import React from "react";

interface InfoSectionProps {
  title: string;
  descriptionType: "paragraph" | "list";
  description: string | string[]; // Can be either a string or array of strings
  iconName: string;
  image?: string;
  reversed?: boolean;
}

export default function InfoSection({
  title,
  descriptionType,
  description,
  iconName,
  image,
  reversed,
}: InfoSectionProps) {
  const Icon = getIconByName(iconName);

  const renderDescription = () => {
    if (descriptionType === "list" && Array.isArray(description)) {
      return (
        <ul className="list-disc pl-4 space-y-2" style={theme.font.paragraph}>
          {description.map((item, index) => (
            <li key={index} className="text-black">
              {item}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <div className="text-black leading-relaxed" style={theme.font.paragraph}>
        {description as string}
      </div>
    );
  };

  const textSection = (
    <div
      className={` md:w-1/2 bg-white px-8 py-20 ${
        reversed ? "rounded-r-2xl" : "rounded-l-2xl"
      }`}
    >
      <div className="max-w-max flex flex-col mb-10">
        <div className="flex flex-col items-center">
          {Icon && <Icon size={50} className="text-yellow mb-4" />}
        </div>

        <h3 className="text-black" style={theme.font.titleMedium}>
          {title}
        </h3>
      </div>

      <div
        className="text-black text-justify leading-relaxed whitespace-pre-line"
        style={theme.font.paragraph}
      >
        {renderDescription()}
      </div>
    </div>
  );

  const imageSection = (
    <img src={image ?? undefined} alt={image}
      className={`w-full md:w-1/2 object-cover bg-gray-300 ${
        reversed ? "rounded-l-2xl" : "rounded-r-2xl"
      }`}
    >
      
    </img>
  );

  return (
    <section className="min-h-[30em] flex flex-col md:flex-row">
      <div className="flex flex-col md:flex-row w-full">
        {reversed ? imageSection : textSection}
        {reversed ? textSection : imageSection}
      </div>
    </section>
  );
}
