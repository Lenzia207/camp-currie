import HeaderBanner from "@/components/Banner/HeaderBanner";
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
      <HeaderBanner {...data}/>

      <div className="lg:px-10">
        <div className="py-6 lg:py-20">
          <DescriptionOverview description={data.description} />
        </div>

        <InfoSection
          descriptionType="paragraph"
          title={data.valueSection[0].title}
          description={data.valueSection[0].description}
          iconName={data.valueSection[0].icon}
          image={data.valueSection[0].image}
        />
        <CurvedPath variant={"curve1"} />

        <InfoSection
          descriptionType="paragraph"
          title={data.valueSection[1].title}
          description={data.valueSection[1].description}
          iconName={data.valueSection[1].icon}
          image={data.valueSection[1].image}
          reversed
        />
        <CurvedPath variant={"curve2"} />
        <CardGridSection
          title={data.valueSection[2].title}
          description={data.valueSection[2].description}
          iconName={data.valueSection[2].icon}
          cards={data.valueSection[2].cards}
        />
      </div>
    </div>
  );
}
