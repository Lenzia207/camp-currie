import AppCard from "@/components/Cards/AppCards";
import { theme } from "@/config/theme";
import { ValueCard } from "../../ueber-uns/types/types";

interface AboutSectionProps {
  title: string;
  description: string;
  valueSection?: ValueCard[];
  locale?: string;
}

export default function AboutSection({
  title,
  description,
  valueSection = [],
  locale,
}: AboutSectionProps) {
  return (
    <header className="flex flex-col bg-primary text-center p-16 space-y-16">
      {title && (
        <h1
          className="font-anton text-7xl text-white"
          style={theme.font.titleLarge}
        >
          {title}
        </h1>
      )}
      {description && (
        <p className="mt-4 px-20 md text-white" style={theme.font.paragraph}>
          {description}
        </p>
      )}

      {valueSection.length > 0 && locale && (
        <div className="flex gap-10 justify-center items-stretch flex-wrap">
          {valueSection.map((card, id) => (
            <AppCard
              key={id}
              variant="icon"
              title={card.title}
              description={card.description}
              iconName={card.icon}
              iconColor="text-yellow"
              href={`/${locale}/ueber-uns`}
            />
          ))}
        </div>
      )}
    </header>
  );
}
