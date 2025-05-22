import { ContactPageData } from "../types/types";
import { getTranslations } from "next-intl/server";

/*
 * Fetches the translation data for the contact page.
 */
export async function fetchContactPageData(locale: string): Promise<ContactPageData> {
  const contactData = await import(`../../../../../messages/${locale}/contact.json`);
  return contactData.default.KontaktPage;
}