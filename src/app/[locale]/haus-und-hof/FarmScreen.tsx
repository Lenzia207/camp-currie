import HeaderBanner from "@/components/Banner/HeaderBanner";
import { FarmPageData } from "./types/farm-types";
import DescriptionOverview from "@/components/ui/Texts/DescriptionOverview";
import ImageGalleryList from "./components/ImageGalleryList";
import BulletPointBanner from "@/components/ui/Texts/BulletPointBanner";
import HofArealSection from "./components/HofArealSection";

interface FarmScreenProps {
  data: FarmPageData;
}

export default async function FarmScreen({ data }: FarmScreenProps) {
  return (
    <div>
      <HeaderBanner {...data} />
      <div className="flex flex-col gap-6 lg:gap-20">
        <DescriptionOverview description={data.description} />
        <ImageGalleryList items={data.imageGallerySection.farmArea ?? []} />
      </div>
      <BulletPointBanner
        title={data.quickInfoBanner.header}
        bulletList={data.quickInfoBanner.bulletList ?? []}
      />

      {/* Still in Process */}
      <HofArealSection
        pageTitle={data.hofArealSection?.header ?? ""}
        imageMap={data.hofArealSection?.imageMap ?? ""}
      />
    </div>
  );
}
