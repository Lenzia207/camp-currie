/*
 * Fetches the translation data for the news page.
 */
import { JoinPageData } from "../types/join-types";

export async function fetchJoinPageData(locale: string): Promise<JoinPageData> {
  const joinData = await import(`../../../../../messages/${locale}/join.json`);
  return joinData.default.JoinPage;
}
