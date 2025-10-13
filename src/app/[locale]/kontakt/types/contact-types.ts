import exp from "constants";
import { FAQSectionData } from "../../home/types/home-types";

/**
 * Type declarations for the contact page.
 */
export interface ContactPageData {
  title: string;
  description: string;
  contactCards: ContactCard[];
  locationTitle: string;
  arrivalByBus: string;
  arrivalByCar: string;
  locationCards: LocationCard[];
  visitUsSection: VisitUsSectionData;
  faqSection: FAQSectionData;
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
  action?: string | null;
  titleHover?: string;
  iconHover?: string;
}

export interface LocationCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  href?: string | null;
  action?: string | null;
  titleHover?: string;
  iconHover?: string;
}

export interface VisitUsSectionData {
  title: string;
  socialMedia: SocialMediaGroup;
}

export interface SocialMediaGroup {
  ccSocialMedia: SocialMediaItem[];
  ccGeneralSocialMedia: SocialMediaItem[];
  otherSocialMedia: SocialMediaItem[];
}

export interface SocialMediaItem {
  name: string;
  image: string;
  href: string;
}
