import { FooterData } from "../types/footer-types";

/*
 * Fetches the translation data for the footer.
 */
export async function fetchFooterData(locale: string): Promise<FooterData> {
  const footerData = await import(`/messages/${locale}/footer.json`);

  return footerData.default.FooterData;
}
