import PageWrapper from "@/components/PageWrapper";
import { LocaleParams } from "@/i18n/local-params";
import Image from "next/image";

export default async function ShopPage(props: LocaleParams) {
  const { locale } = await props.params;

  return (
    <PageWrapper
    locale={locale}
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
