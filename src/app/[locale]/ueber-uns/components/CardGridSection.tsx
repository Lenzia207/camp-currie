import { getIconByName } from "@/app/utils/utils";
import AppCards from "@/components/Cards/AppCards";
import { theme } from "@/config/theme";
import { ValueCard } from "../types/types";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";

interface CardGridSectionProps {
  title: string;
  description: string;
  iconName: string;
  cards: ValueCard[];
}

export default function CardGridSection({
  title,
  description,
  iconName,
  cards,
}: CardGridSectionProps) {
  const Icon = getIconByName(iconName);
  const styleWithLessCards =
    cards.length < 3 ? "justify-items-center lg:grid-cols-2" : "";

  return (
    <section className="px-10 mb-20">
      <div className="w-full h-auto bg-white rounded-2xl p-20">
        <div className="flex flex-col items-center mb-14 ">
          {Icon && <Icon size={50} className="text-yellow mb-4" />}
          <h3 className="text-black mb-10" style={theme.font.titleMedium}>
            {title}
          </h3>
          <p
            className="text-black leading-relaxed whitespace-pre-line"
            style={theme.font.paragraph}
          >
            {processLinksInText(description, { autoDetectUrls: true })}
          </p>
        </div>
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-10 ${styleWithLessCards}`}

        >
          {cards.map((card: ValueCard, index) => (
            <AppCards
              variant="info"
              key={index}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
