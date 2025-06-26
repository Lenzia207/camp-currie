import AppCard from "@/components/Cards/AppCards";
import { theme } from "@/config/theme";
import { ValueCard } from "../../ueber-uns/types/types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";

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
    <header className="flex flex-col bg-primary text-center py-10  px-4 sm:px-8 md:px-12 lg:px-16 space-y-8 lg:space-y-16">
      {title && description && (
        <TitleHeader
          title={title}
          textColor="text-white"
          paragraph={description}
        />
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
