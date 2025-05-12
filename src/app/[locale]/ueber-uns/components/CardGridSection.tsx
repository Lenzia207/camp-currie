import { getIconByName } from "@/app/utils";
import AppCards from "@/components/ui/Cards/AppCards";
import AppCard from "@/components/ui/Cards/AppCards";
import { theme } from "@/config/theme";

interface CardGridSectionProps {
  title: string;
  description: string;
  iconName: string;
}

export default function CardGridSection({
  title,
  description,
  iconName,
}: CardGridSectionProps) {
  const Icon = getIconByName(iconName);
  return (
    <section className="px-20 mb-20">
      <div className="flex flex-col w-full min-h-[60rem] bg-white rounded-2xl p-20">
        {Icon && <Icon size={50} className="text-yellow mb-4" />}
        <h3 className="text-black" style={theme.font.titleMedium}>
          {title}
        </h3>
        <p className="text-black leading-relaxed" style={theme.font.paragraph}>{description}</p>

      <AppCards variant="info"  title="Wirtschaftliche Unabhängigkeit" description="Wir arbeitet stetig daran so viel wie möglich von unseren eigenen Nahrungsmitteln, Energie und anderen Notwendigkeiten produzieren, um unsere Abhängigkeit von externen Systemen zu verringern." />
      </div>

    </section>
  );
}
