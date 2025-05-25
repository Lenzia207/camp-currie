import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import { theme } from "@/config/theme";
import InfoSection from "./components/InfoSection";
import CurvedPath from "./components/CurvedPath";
import CardGridSection from "./components/CardGridSection";
import { AboutPageData } from "./types/types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";

interface AboutScreenProps {
  data: AboutPageData;
}

export default function AboutScreen({ data }: AboutScreenProps) {
  return (
    <div className="bg-background">
      <HeaderBanner
        title={data.title}
        imageUrl={""}
        className="text-black"
      />

      <DescriptionOverview description={data.description} />

      <InfoSection
        title={"Geschichte"}
        descriptionType="paragraph"
        description={
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua."
        }
        iconName={"BookOpenText"}
      />
      <CurvedPath variant={"curve1"} />

      <InfoSection
        title={"Vision"}
        descriptionType="paragraph"
        description={
          "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua."
        }
        iconName={"Sun"}
        reversed
      />
      <CurvedPath variant={"curve2"} />
      <CardGridSection
        title={data.valueSection.title}
        description={data.valueSection.description}
        iconName={data.valueSection.icon}
        cards={data.valueSection.cards}
      />
    </div>
  );
}
