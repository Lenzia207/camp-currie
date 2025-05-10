import AppCard from "@/components/ui/Cards/AppCards";
import { theme } from "@/config/theme";
import { AboutCard, HomePageData } from "../types/types";

interface AboutSectionProps {
  aboutData: AboutCard[];
  header: string;
  description: string;
}

export default function AboutSection({
  aboutData,
  header,
  description,
}: AboutSectionProps) {
  return (
    <header className="bg-primary text-center p-16 space-y-16">
      <h1
        className="font-anton text-7xl text-white"
        style={theme.font.titleLarge}
      >
        {header}
      </h1>
      <p className="mt-4 px-20 md text-white" style={theme.font.paragraph}>
        {description}
      </p>

      <div className="flex flex-row gap-10 justify-center items-stretch flex-wrap">
        {aboutData.map((card: AboutCard) => (
          <AppCard
            key={card.id}
            variant="icon"
            title={card.title}
            description={card.description}
            iconName={card.icon}
          />
        ))}
      </div>
    </header>
  );
}
