import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { JoinProcessSteps } from "../types/join-types";
import AppCard from "@/components/Cards/AppCards";
import { theme } from "@/config/theme";

interface JoinProcessSectionProps {
  title: string;
  steps: JoinProcessSteps[];
}

export default function JoinProcessSection({
  title,
  steps,
}: JoinProcessSectionProps) {
  return (
    <div className="py-36 px-10">
      <div className="flex justify-center mb-20">
        <TitleHeader title={title} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-6xl mx-auto relative">
        {steps.map((step, index) => (
          <div
            key={index}
            // looks for even/odd index to adjust position to give a staggered layout
            className={`relative ${
              index % 2 === 1 ? "md:translate-y-24" : ""
            } ${index >= 1 && index <= 3 ? "mb-20" : ""}`}
          >
            {/* Step number badge */}
            <div
              className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center"
              style={theme.font.titleMediumSmall}
            >
              {step.stepNumber}
            </div>

            {/* Content card */}
            <div className="p-8">
              <h3
                className="mb-4 text-center"
                style={theme.font.titleMediumSmall}
              >
                {step.title}
              </h3>
              <p
                className="text-black text-justify px-16 "
                style={theme.font.paragraphLight}
              >
                {step.description}
              </p>
            </div>

            {/* Connecting curve (except for last item) */}
            {/* {index < steps.length - 1 && (
              <div
                className={`hidden md:block absolute ${
                  index % 2 === 0
                    ? "-rotate-45 top-full -right-8"
                    : "rotate-45 top-1/2 -left-8"
                } w-32 h-32 border-t-4 border-primary rounded-tl-full`}
              />
            )} */}
          </div>
        ))}
      </div>
    </div>
  );
}
