import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { InfoCards, JoinProcessSteps } from "../types/join-types";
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
          <>
            <div key={index} />
            <div>{card.stepNumber}</div>
            <div>{card.title}</div>
            <div>{card.description}</div>
          </>
        ))}
      </div>
    </div>
  );
}
