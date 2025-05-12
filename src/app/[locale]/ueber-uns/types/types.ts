/**
 * Type declarations for the home page.
 */
export interface AboutPageData {
  pageTitle: string;
  pageDescription: string;
  valueSection: ValueSectionData;

}

export interface ValueSectionData {
  title: string;
  description: string;
  icon: string;
  cards: ValueCard[];
}

export interface ValueCard {
  id: string;
  title: string;
  description: string;

}
