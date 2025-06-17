/**
 * Type declarations for the home page.
 */
export interface AboutPageData {
  title: string;
  description: string;
  headerImage: string;
  valueSection: ValueSectionData[];
}

export interface ValueSectionData {
  title: string;
  description: string;
  icon: string;
  image: string;
  cards: ValueCard[];
}

export interface ValueCard {
  icon: string;
  title: string;
  description: string;
}
