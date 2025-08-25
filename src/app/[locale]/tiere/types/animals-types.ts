export interface AnimalsPageData {
  title: string;
  headerImage: string;
  description: string;
  animalsSection: {
    animals: Animal[];
  };
  foodProductsSection: FoodProductsSection;
  gallerySection: GallerySection;
  sponsorSection: SponsorSection;
}

// Animal Section for the animals page
export interface Animal {
  name: string;
  image: string;
  description: string;
  breeds: Breed[];
  animalNameSlug: string;
}

export interface Breed {
  name: string;
  description?: string;
  image: string;
  attributes: Attributes;
  shop: ShopAnimalBreed;
  slug: string;
}

export interface Attributes {
  title: string;
  list: string[];
}
export interface ShopAnimalBreed {
  orderTitle: string;
  orderDescription: string;
  products: Products[];
}
export interface Products {
  name: string;
  price: number;
  image: string;
  orderType: string;
}

export interface FoodProductsSection {
  title: string;
  description: string;
  products: FoodProduct[];
}

export interface FoodProduct {
  icon: string;
  name: string;
  description: string;
  price: string;
}

// Gallery section for the animals page
export interface GallerySection {
  title: string;
  imageAnimals: string[];
}

// Sponsor section for the animals page
export interface SponsorSection {
  title: string;
  description: string;
  image: string;
  callToActionText: string;
  buttonCallToAction: string;
}
