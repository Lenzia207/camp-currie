import { getIconByName } from "@/app/utils";
import AppCards from "@/components/ui/Cards/AppCards";
import AppCard from "@/components/ui/Cards/AppCards";
import { theme } from "@/config/theme";
import { ValueCard } from "../types/types";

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

  return (
    <section className="px-20 mb-20">
      <div className="w-full h-auto bg-white rounded-2xl p-20">
        <div className="flex flex-col items-center mb-20 ">
          {Icon && <Icon size={50} className="text-yellow mb-4" />}
          <h3 className="text-black mb-10" style={theme.font.titleMedium}>
            {title}
          </h3>
          <p
            className="text-black leading-relaxed"
            style={theme.font.paragraph}
          >
            {description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
          {cards.map((card: ValueCard) => (
            <AppCards
              variant="info"
              key={card.id}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
