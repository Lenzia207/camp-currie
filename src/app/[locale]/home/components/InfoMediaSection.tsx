import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React from "react";
import { AnimalSection, HofSection } from "../types/home-types";
import Link from "next/link";

interface InfoMediaSectionProps {
  data: AnimalSection | HofSection;
  animalData?: HofSection;
  reversed?: boolean;
  hrefButton: string;
}
export default function InfoMediaSection({
  data,
  hrefButton,
  reversed,
}: InfoMediaSectionProps) {
  if (!data) return null;

  const TextColumn = (
    <div className="flex-1 flex flex-col min-h-[570px]">
      <h2
        className="text-black"
        style={theme.font.titleLarge}
      >
        {data.title}
      </h2>
      <div className="w-16 border-b-2 border-gray-800 mt-1 mb-6"></div>
      <p
        className="text-black mb-6 leading-relaxed"
        style={theme.font.paragraph}
      >
        {data.description}
      </p>
      <Link href={hrefButton}>
      <AppButton variant="general" text={"Mehr Anzeigen"} font={"titleSmall"} />
      </Link>
    </div>
  );

  const MediaColumn = (
    <div className="flex-1">
      <div className="bg-gray-300 rounded-lg flex items-center justify-center w-full min-h-[570px]">
        <span className="text-xl text-gray-600">Videomontage</span>
      </div>
    </div>
  );

  return (
    <section className="flex flex-col py-28 px-20 items-start gap-8 md:flex-row bg-white">
      {reversed ? MediaColumn : TextColumn}
      {reversed ? TextColumn : MediaColumn}
    </section>
  );
}
