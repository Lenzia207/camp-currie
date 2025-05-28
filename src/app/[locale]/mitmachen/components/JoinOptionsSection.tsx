import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { InfoCards } from "../types/join-types";
import AppCard from "@/components/Cards/AppCards";

interface JoinOptionsSectionProps {
  title: string;
  infoCards: InfoCards[];
}

export default function JoinOptionsSection({
  title,
  infoCards,
}: JoinOptionsSectionProps) {
  return (
    <div className="py-20 px-10 bg-background">
      <div className="flex justify-center">
        <TitleHeader title={title} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
        {infoCards.map((card, index) => (
          <AppCard
            key={index}
            variant={"info"}
            title={card.title}
            description={card.description}
          />
        ))}
      </div>
    </div>
  );
}
