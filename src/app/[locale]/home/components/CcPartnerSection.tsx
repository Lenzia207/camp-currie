import React from "react";
import type { CCPartners } from "../types/home-types";
import AppBanner from "../../../../components/Banner/AppBanner";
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
    <div className="bg-white py-2 lg:py-4 pb-8 lg:pb-10">
      <TitleHeader title={title} centred />
      <AppBanner data={ccPartners} type={"image"} />
    </div>
  );
}
