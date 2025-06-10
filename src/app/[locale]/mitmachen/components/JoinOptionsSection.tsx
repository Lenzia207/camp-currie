import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { InfoCards } from "../types/join-types";
import AppCard from "@/components/Cards/AppCards";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";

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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 justify-items-center mt-10">
        {infoCards.map((card, index) => {

          // filter out links in the card.descriptionBulletlist
          const descriptionBulletlist: React.ReactNode[] =
            card.descriptionBulletlist.flatMap((bullet, i) => {
              const result = processLinksInText(bullet, {
                manualLink: {
                  searchText: "WWOOF",
                  href: "https://www.wwoof.at/",
                },
              });
              return result;
            });

          return (
            <AppCard
              key={index}
              variant={"optionInfo"}
              title={card.title}
              description={card.description}
              bulletList={descriptionBulletlist}
            />
          );
        })}
      </div>
    </div>
  );
}
