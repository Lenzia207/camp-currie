export interface LocaleParams {
  params: Promise<{
    locale: string;
  }>;
}

// Animal Page Params
export interface LocaleAnimalParams {
  params: Promise<{
    locale: string;
    slugAnimal: string;
  }>;
}
export interface LocaleAnimalBreedParams {
  params: Promise<{
    locale: string;
    slugAnimalBreed: string;
  }>;
}

// Mitmachen Page Params


// News Page Params
export interface LocaleNewsParams {
  params: Promise<{
    locale: string;
    slugNews: string;
  }>;
}


