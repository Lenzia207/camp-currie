import HeaderBanner from "@/components/Banner/HeaderBanner";
import { FarmPageData } from "./types/farm-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import ImageGalleryList from "./components/ImageGalleryList";
import BulletPointBanner from "@/components/ui/Texts/BulletPointBanner";
import HofArealSection from "./components/HofArealSection";

// TODO adding data in farm.json corretcly

interface FarmScreenProps {
  data: FarmPageData;
}

export default async function FarmScreen({ data }: FarmScreenProps) {
  return (
    <div className="mb-40">
      <HeaderBanner title={data.pageTitle} imageUrl={data.headerImage ?? ""} />
      <div className="px-10 pb-20">
        <DescriptionOverview description={data.pageDescription} />
        <ImageGalleryList items={data.imageGallerySection.farmArea ?? []} />
      </div>
      <BulletPointBanner
        title={data.quickInfoBanner.header}
        bulletList={data.quickInfoBanner.bulletList ?? []}
      />
      <HofArealSection pageTitle={data.hofArealSection?.header ?? ""} />
    </div>
  );
}
