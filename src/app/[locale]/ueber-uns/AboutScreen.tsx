import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import { theme } from "@/config/theme";
import InfoSection from "./components/InfoSection";
import CurvedPath from "./components/CurvedPath";
import CardGridSection from "./components/CardGridSection";
import { AboutPageData } from "./types/types";



interface AboutScreenProps {
  data: AboutPageData;
}

export default function AboutScreen({ data }: AboutScreenProps) {
  return (
    <div className="bg-background">
      <HeaderBanner title={data.pageTitle} imageUrl={""} className="text-black" />

      <p
        className="p-20 md text-black text-center"
        style={theme.font.paragraph}
      >
        {/* {aboutData.description} */}
        {data.pageDescription}
      </p>

      <InfoSection title={"Geschichte"} description={""} iconName={"Shell"} />
      <CurvedPath variant={"curve1"} />

      <InfoSection title={"Vision"} description={""} iconName={"Shell"} reversed />
      <CurvedPath variant={"curve2"} />
      <CardGridSection title={data.valueSection.title} description={data.valueSection.description} iconName={data.valueSection.icon} />
    </div>
  );
}
