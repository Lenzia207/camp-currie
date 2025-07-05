import InteractiveMap from "@/components/InteractiveMap/InteractiveMap";
import polygonAreas from "../data/mapType";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface HofArealSectionProps {
  pageTitle: string;
}

export default function HofArealSection({ pageTitle }: HofArealSectionProps) {
  return (
    <SectionWrapper title={pageTitle}>
      <InteractiveMap
        mapImage="/images/map/cc-google-map.png"
        polygonAreas={polygonAreas}
      />
    </SectionWrapper>
  );
}
