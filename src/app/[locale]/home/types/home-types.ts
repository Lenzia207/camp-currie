import { NewsPageData } from "../../news/types/news-types";

/**
 * Type declarations for the home page.
 */
export interface HomePageData {
  landingSection: LandingSection;
  aboutSection: AboutSectionData;
  hofSection: HofSection;
  animalSection: AnimalSection;
  communitySection: CommunitySectionData;
  imageGallerySection: ImageGallerySection;
  newsSection: NewsPageData;
  ccPartnerSection: CCPartnerSection;
  faqSection: FAQSectionData;
}

export interface LandingSection {
  headerText: string;
  headerSubText: string;
}

export interface AboutSectionData {
  title: string;
  description: string;
  cards: AboutCards[];
}

export interface AboutCards {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface HofSection {
  title: string;
  description: string;
  // video: string;
}

export interface AnimalSection {
  title: string;
  description: string;
  // video: string;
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
