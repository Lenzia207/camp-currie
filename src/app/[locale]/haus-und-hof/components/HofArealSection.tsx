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
      <InteractiveMap
        mapImage={imageMap}
        polygonAreas={polygonAreas}
        attribution={
          <>
            Datenquelle:{" "}
            <a
              href="https://basemap.at/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              basemap.at
            </a>{" "}
            (CC BY 4.0)
          </>
        }
      />
    </SectionWrapper>
  );
}
