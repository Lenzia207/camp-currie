import PageWrapper from "@/components/PageWrapper";
import Image from "next/image";

export default async function ShopPage() {
  return (
    <PageWrapper
      pageContent={
        <div className="flex justify-center p-20">
          <Image
            src="/images/coming-soon-shop.webp"
            alt="Coming Soon Shop"
            width={720}
            height={720}
          />
        </div>
      }
    />
  );
}
