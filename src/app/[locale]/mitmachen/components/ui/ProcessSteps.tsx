import { theme } from "@/config/theme";

interface ProcessStepsProps {
  items: {
    stepNumber: number;
    title: string;
    description: string;
  }[];
}

export default function ProcessSteps({ items }: ProcessStepsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16 max-w-6xl mx-auto relative">
      {items.map((item, index) => (
        <div
          key={index}
          // looks for even/odd index to adjust position to give a staggered layout
          className={`relative ${index % 2 === 1 ? "md:translate-y-24" : ""} ${
            index >= 1 && index <= 2 ? "mb-28" : ""
          }`}
        >
          {/* Step number badge */}
          <div
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center"
            style={theme.font.titleMediumSmall}
          >
            {item.stepNumber}
          </div>

          {/* Content card */}
          <div className="p-8">
            <h3
              className="mb-4 text-center"
              style={theme.font.titleMediumSmall}
            >
              {item.title}
            </h3>
            <p
              className="text-black text-justify px-16 "
              style={theme.font.paragraphLight}
            >
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
