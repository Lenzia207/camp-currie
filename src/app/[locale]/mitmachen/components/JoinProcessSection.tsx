import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { JoinProcessSteps } from "../types/join-types";
import ProcessSteps from "./ui/ProcessSteps";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface JoinProcessSectionProps {
  title: string;
  steps: JoinProcessSteps[];
}

export default function JoinProcessSection({
  title,
  steps,
}: JoinProcessSectionProps) {
  return (
    <SectionWrapper title={title} bg="bg-white">
      <ProcessSteps items={steps} />
    </SectionWrapper>
  );
}
