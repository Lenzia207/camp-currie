import React from "react";
import type { CCPartners } from "../types/home-types";
import AppBanner from "../../tiere/[slugAnimal]/[slugAnimalBreed]/components/AppBanner";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";

interface CcPartnerSectionProps {
  title: string;
  ccPartners: CCPartners[];
}

export default function CcPartnerSection({
  title,
  ccPartners = [],
}: CcPartnerSectionProps) {
  if (!ccPartners) return null;

  return (
    <div className="bg-white pb-10">
      <TitleHeader title={title} centred />
      <AppBanner data={ccPartners} type={"image"} />
    </div>
  );
}
