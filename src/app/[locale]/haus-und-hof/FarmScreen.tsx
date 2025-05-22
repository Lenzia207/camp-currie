import HeaderBanner from "@/components/HeaderBanner/HeaderBanner";
import { FarmPageData } from "./types/farm-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import ImageGalleryList from "./components/ImageGalleryList";
import BulletPointBanner from "@/components/ui/Texts/BulletPointBanner";
import HofArealSection from "./components/HofArealSection";

interface FarmScreenProps {
  data: FarmPageData;
}

export default async function FarmScreen({ data }: FarmScreenProps) {
  console.log('Farm data:', JSON.stringify(data, null, 2));
  return (
    <div className="mb-40">
      <HeaderBanner
        title={data.pageTitle}
        imageUrl={data.headerImage ?? ""}
        className="text-black"
      />
      <DescriptionOverview description={data.pageDescription} />

      <ImageGalleryList items={data.imageGallerySection.farmArea} />
      <BulletPointBanner title={data.quickInfoBanner.header} bulletList={data.quickInfoBanner.bulletList ?? []} />
      <HofArealSection pageTitle={data.hofArealSection?.header ?? ""} />
    </div>
  );
}
