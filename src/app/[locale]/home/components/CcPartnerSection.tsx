import React from "react";
import type { CCPartners } from "../types/home-types";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import AppBanner from "../../tiere/[slugAnimal]/[slugAnimalBreed]/components/AppBanner";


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
    <SectionWrapper pageTitle={title} bg={"bg-white"}>
       <AppBanner data={ccPartners}  type={"image"} />

    </SectionWrapper>
  );
}
