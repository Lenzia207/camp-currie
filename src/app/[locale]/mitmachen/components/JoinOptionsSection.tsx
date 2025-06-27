import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { InfoCards } from "../types/join-types";
import AppCard from "@/components/Cards/AppCards";
import { processLinksInText } from "@/app/utils/processText/process-links-in-text";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";

interface JoinOptionsSectionProps {
  title: string;
  infoCards: InfoCards[];
}

export default function JoinOptionsSection({
  title,
  infoCards,
}: JoinOptionsSectionProps) {
  return (
    <SectionWrapper title={title}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 justify-items-center mt-10 lg:mt-20">
        {infoCards.map((card, index) => {
          // filter out links in the card.descriptionBulletlist
          const descriptionBulletlist: React.ReactNode[] =
            card.descriptionBulletlist.flatMap((bullet) => {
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
    </SectionWrapper>
  );
}
