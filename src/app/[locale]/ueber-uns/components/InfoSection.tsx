import { getIconByName } from "@/app/utils/utils";
import { theme } from "@/config/theme";
import Image from "next/image";
import React from "react";

interface InfoSectionProps {
  title: string;
  descriptionType: "paragraph" | "list";
  description: string | string[];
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
        <ul className="list-disc pl-4 space-y-2 paragraph-sm lg:paragraph">
          {description.map((item, index) => (
            <li key={index} className="text-black">
              {item}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <div className="paragraph-sm lg:paragraph text-black leading-relaxed">
        {description as string}
      </div>
    );
  };

  const textSection = (
    <div
      className={`md:w-1/2 bg-white justify-items-center px-8 py-10 lg:py-20 
        ${reversed 
          ? "rounded-t-2xl md:rounded-t-none md:rounded-r-2xl lg:rounded-r-2xl" 
          : "rounded-t-2xl md:rounded-t-none md:rounded-l-2xl lg:rounded-l-2xl"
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

      <div className="paragraph-sm lg:paragraph text-black text-justify leading-relaxed whitespace-pre-line">
        {renderDescription()}
      </div>
    </div>
  );

  const imageSection = image ? (
    <div
      className={`relative w-full md:w-1/2 h-[30em] md:h-auto overflow-hidden 
        ${reversed 
          ? "rounded-b-2xl md:rounded-b-none md:rounded-l-2xl lg:rounded-l-2xl" 
          : "rounded-b-2xl md:rounded-b-none md:rounded-r-2xl lg:rounded-r-2xl"
        }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover"
      />
    </div>
  ) : null;

  return (
    <section
      className={`flex flex-col w-full px-6 lg:px-0  overflow-hidden ${
        reversed ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {textSection}
      {imageSection}
    </section>
  );
}