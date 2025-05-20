export interface FarmPageData {
    pageTitle: string;
    pageDescription: string;
    headerImage?: string;
    imageGallerySection: {
      farmArea: ImageGalleryFarmArea[];
    };
    quickInfoBanner: QuickInfoBanner;
  }
  
  export interface ImageGalleryFarmArea {
    areaImages: string[];
    title: string;
    description: string;
  }
  
  interface FarmAreaImages {
    image: string;
    description: string;
  }

  export interface QuickInfoBanner {
    header: string;
    columns?: string[][];
  }

  // interface QuickInfoBannerBulletPoints {
  //   bulletPoint: string;
  // }