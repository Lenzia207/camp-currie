import InteractiveMap from "@/components/InteractiveMap/InteractiveMap";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";

interface HofArealSectionProps {
  pageTitle: string;
}

export default function HofArealSection({ pageTitle }: HofArealSectionProps) {
  return (
    <div>
      <TitleHeader title={pageTitle} centred />

      <InteractiveMap />
    </div>
  );
}
