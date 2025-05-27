export interface LocaleParams {
  params:  Promise<{
    locale: string;
  }>;
}
export interface LocaleSlugParams {
  params: Promise<{
    locale: string;
    slug: string
  }>;
}