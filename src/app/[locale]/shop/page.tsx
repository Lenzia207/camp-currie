import PageWrapper from "@/components/PageWrapper";
import { getTranslations } from "next-intl/server";

export default async function ShopPage() {

  return (
    <PageWrapper
      pageContent={
        <div>
          <h1>Unser Shop</h1>
        </div>
      }
    />
  );
}