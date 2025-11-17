import { NewsPageData } from "../../news/types/news-types";
import { AboutPageData } from "../../ueber-uns/types/types";

/**
 * Type declarations for the home page.
 */
export interface HomePageData {
  landingSection: LandingSection;
  pageDescription: string;
  aboutSection: AboutPageData;
  hofSection: HofSection;
  animalSection: AnimalSection;
  communitySection: CommunitySectionData;
  imageGallerySection: ImageGallerySection;
  newsSection: NewsPageData;
  ccPartnerSection: CCPartnerSection;
  faqSection: FAQSectionData;
  bioZertifikatSection: BioZertifikatSection;
}

export interface LandingSection {
  title: string;
  subTitle: string;
}

export interface HofSection {
  title: string;
  description: string;
  btnText: string;
  images: string[];
}

export interface AnimalSection {
  title: string;
  description: string;
  btnText: string;
  images: string[];
}
export interface CommunitySectionData {
  title: string;
  subTitle: string;
  description: string;
  callToActionText: string;
  callToActionButton: string;
  // video: string;
}

export interface ImageGalleryCategory {
  image: string;
  categoryName: string;
  description: string;
}
export interface ImageGallerySection {
  title: string;
  categories: ImageGalleryCategory[];
}

export interface CCPartners {
  name: string;
  image: string;
  href: string;
}
export interface CCPartnerSection {
  title: string;
  ccPartners: CCPartners[];
}
export interface FAQItem {
  question: string;
  answer: string;
}
export interface FAQSectionData {
  title: string;
  questions: FAQItem[];
}

export interface BioZertifikatSection {
  title: string;
  imageLogo: string;
  imageCertificate: string;
} 
