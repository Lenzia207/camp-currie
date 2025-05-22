import { FarmPageData } from "../types/farm-types";

export async function fetchFarmPageData(locale: string): Promise<FarmPageData> {
  const farmData = await import(`../../../../../messages/${locale}/farm.json`);
  return farmData.default.FarmPage;
}
