export interface AnimalsPageData {
  title: string;
  description: string;
  animalsSection: {
    animals: Animal[];
  };
  gallerySection: {};
  animalSponsorSection: {};
}

export interface Animal {
  name: string;
  image: string;
  description: string;
  breeds: Breed[];
  animalNameSlug: string;
}

export interface Breed {
  name: string;
  description: string;
  image: string;
  attributes: Attributes;
  slug: string;
}

export interface Attributes {
  title: string;
  list: string[];
}
