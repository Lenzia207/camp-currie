export interface FarmPageData {
  title: string;
  description: string;
  headerImage: string;
  imageGallerySection: {
    farmArea: ImageGalleryFarmArea[];
  };
  quickInfoBanner: QuickInfoBanner;
  hofArealSection?: {
    header: string;
    imageMap: string;
  };
}

export interface ImageGalleryFarmArea {
  areaImages: FarmAreaImages[];
  title: string;
  description: string;
}

export interface FarmAreaImages {
  image: string;
  description: string;
}

export interface QuickInfoBanner {
  header: string;
  bulletList: { bulletPoint: string }[];
}
