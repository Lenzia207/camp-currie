import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import HeaderText from "@/components/ui/Texts/SectionWrapper";
import { theme } from "@/config/theme";

interface HofArealSectionProps {
  pageTitle: string;
}

export default function HofArealSection({ pageTitle }: HofArealSectionProps) {
  return (
    <div>
      <SectionWrapper pageTitle={pageTitle}>
        <div>
            
        </div>
      </SectionWrapper>
    </div>
  );
}
