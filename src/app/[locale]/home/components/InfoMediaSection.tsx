import AppButton from "@/components/ui/Buttons/AppButton";
import { theme } from "@/config/theme";
import React from "react";
import { AnimalSection, HofSection } from "../types/home-types";
import Link from "next/link";

interface InfoMediaSectionProps {
  animalData?: HofSection;
  reversed?: boolean;
  title: string;
  description: string;
  btnHref: string;
  btnText: string;
}
export default function InfoMediaSection({
  title,
  description,
  btnHref,
  btnText,
  reversed,
}: InfoMediaSectionProps) {
  const TextColumn = (
    <div className="flex-1 flex flex-col justify-between min-h-[570px]">
      <div>
        <h2 className="text-black" style={theme.font.titleLarge}>
          {title}
        </h2>
        <div className="w-16 border-b-2 border-gray-800 mt-1 mb-6"></div>
        <p
          className="text-black mb-6 leading-relaxed"
          style={theme.font.paragraph}
        >
          {description}
        </p>
      </div>

      <Link href={btnHref}>
        <AppButton
          variant="general"
          text={btnText}
          font={"titleSmall"}
        />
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
