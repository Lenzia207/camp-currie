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

      <p className="text-black leading-relaxed" style={theme.font.paragraph}>
        {description}
      </p>
    </div>
  );

  const imageSection = (
    <div
      className={`w-full md:w-1/2 bg-gray-300 ${
        reversed ? "rounded-l-2xl" : "rounded-r-2xl"
      }`}
    />
  );

  return (
    <section className="min-h-[40em] px-20 flex flex-col md:flex-row">
      <div className="flex flex-col md:flex-row w-full">
        {reversed ? imageSection : textSection}
        {reversed ? textSection : imageSection}
      </div>
    </section>
  );
}
