/**
 * Type declarations for the contact page.
 */
export interface ContactPageData {
  pageTitle: string;
  pageDescription: string;
  contactCards: ContactCard[];
  locationTitle: string;
  locationDescription: string;

}

/**
 * Type declarations for the contact cards.
 */
export interface ContactCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  href?: string | null;
}
