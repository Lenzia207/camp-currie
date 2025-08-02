import InteractiveMap from "@/components/InteractiveMap/InteractiveMap";
import polygonAreas from "../data/mapType";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface HofArealSectionProps {
  pageTitle: string;
  imageMap: string;
}

export default function HofArealSection({
  pageTitle,
  imageMap,
}: HofArealSectionProps) {
  return (
    <SectionWrapper title={pageTitle}>
      <InteractiveMap mapImage={imageMap} polygonAreas={polygonAreas} />
    </SectionWrapper>
  );
}
