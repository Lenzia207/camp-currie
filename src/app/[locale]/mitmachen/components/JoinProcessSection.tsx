import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { JoinProcessSteps } from "../types/join-types";
import ProcessSteps from "./ui/ProcessSteps";

interface JoinProcessSectionProps {
  title: string;
  steps: JoinProcessSteps[];
}

export default function JoinProcessSection({
  title,
  steps,
}: JoinProcessSectionProps) {
  return (
    <div className="py-10 px-10">
      <div className="flex justify-center mb-20">
        <TitleHeader title={title} />
      </div>

      <ProcessSteps items={steps} />
    </div>
  );
}
