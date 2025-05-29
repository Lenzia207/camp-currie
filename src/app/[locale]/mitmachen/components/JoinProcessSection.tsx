import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { JoinProcessSteps } from "../types/join-types";
import AppCard from "@/components/Cards/AppCards";

interface JoinProcessSectionProps {
  title: string;
  steps: JoinProcessSteps[];
}

export default function JoinProcessSection({
  title,
  steps,
}: JoinProcessSectionProps) {
  return (
    <div className="py-20 px-10">
      <div className="flex justify-center">
        <TitleHeader title={title} />
      </div>
      <div className="py-10">
        {steps.map((card, index) => (
          <AppCard key={index} variant={"optionInfo"} title={card.title} description={card.description} />
    
        ))}
      </div>
    </div>
  );
}
