export interface AboutCard {
    id: string;
    title: string;
    description: string;
    icon: string;
  }
  
  export interface HofSection {
    title: string;
    description: string;
    image: string;
  }
  
  export interface HomePageData {
    aboutSection: {
      cards: AboutCard[];
    };
    hofSection: HofSection;
  }
  