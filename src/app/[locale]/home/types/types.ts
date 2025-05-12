/**
 * Type declarations for the home page.
 */
export interface HomePageData {
  aboutSection: AboutSectionData;
  hofSection: HofSection;
  animalSection: AnimalSection;
  communitySection: CommunitySectionData;
  faqSection: FAQSectionData;
}

export interface AboutSectionData {
  title: string;
  description: string;
  cards: AboutCard[];
}

export interface AboutCard {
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

export interface FAQSectionData {
  title: string;
  questions: FAQItem[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
