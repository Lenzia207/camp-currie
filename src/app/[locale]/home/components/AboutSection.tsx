import AppCard from "@/components/Cards/AppCards";
import { theme } from "@/config/theme";
import { ValueCard } from "../../ueber-uns/types/types";
import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { pageRoutes } from "@/config/page-routes";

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
    <header id="content" className="flex flex-col bg-primary text-center pb-10 lg:py-10 px-6 sm:px-8 md:px-12 lg:px-16 space-y-8 lg:space-y-16 scroll-mt-0 lg:scroll-mt-[50px]">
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
              href={pageRoutes.aboutUs(locale)}
            />
          ))}
        </div>
      )}
    </header>
  );
}
