import AppCard from "@/components/ui/Cards/AppCards";
import { theme } from "@/config/theme";
import { AboutCards } from "../types/home-types";

interface AboutSectionProps {
  title?: string;
  description?: string;
  cards?: AboutCards[];
}

export default function AboutSection({ 
  title = "", 
  description = "", 
  cards = []
}: AboutSectionProps) {
  return (
    <header className="bg-primary text-center p-16 space-y-16">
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

      {cards.length > 0 && (
        <div className="flex flex-row gap-10 justify-center items-stretch flex-wrap">
          {cards.map((card) => (
            <AppCard
              key={card.id}
              variant="icon"
              title={card.title}
              description={card.description}
              iconName={card.icon}
              iconColor="text-yellow"
            />
          ))}
        </div>
      )}
    </header>
  );
}
