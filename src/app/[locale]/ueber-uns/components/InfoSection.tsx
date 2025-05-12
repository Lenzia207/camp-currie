import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";
import React from "react";

interface InfoSectionProps {
  title: string;
  description: string;
  iconName: string;
  reversed?: boolean;
}

export default function InfoSection({
  title,
  description,
  iconName,
  reversed,
}: InfoSectionProps) {
  const Icon = getIconByName(iconName);
  const textSection = (
    <div
      className={`w-full md:w-1/2 bg-white p-8 ${
        reversed ? "rounded-r-2xl" : "rounded-l-2xl"
      }`}
    >
      <div className="flex flex-col mb-4">
        {Icon && <Icon size={50} className="text-yellow mb-4" />}
        <h3 className="text-black" style={theme.font.titleMedium}>
          {title}
        </h3>
      </div>
      <p className="text-black leading-relaxed" style={theme.font.paragraph}>
        {description}
      </p>
    </div>
  );

  const imageSection = (
    <div
      className={`w-full md:w-1/2 bg-gray-300 h-64 md:h-80 ${
        reversed ? "rounded-l-2xl" : "rounded-r-2xl"
      }`}
    />
  );

  return (
    <section className=" px-20 flex flex-row">
      {reversed ? imageSection : textSection}
      {reversed ? textSection : imageSection}
    </section>
  );
}
