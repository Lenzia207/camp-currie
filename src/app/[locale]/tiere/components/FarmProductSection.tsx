import SpotlightCard from "@/components/Cards/SpotlightCard";
import CardContent from "./CardContent";
import SectionWrapper from "@/components/ui/Texts/SectionWrapper";
import { pageRoutes } from "@/config/page-routes";
import Link from "next/link";

interface AnimalProductSectionProps {
  title: string;
  description: string;
  products: {
    icon: string;
    name: string;
    description: string;
    price: string;
  }[];
  locale: string;
}

export default function AnimalProductSection({
  title,
  description,
  products,
  locale,
}: AnimalProductSectionProps) {
  return (
    <SectionWrapper title={title} textColor="text-white" bg="bg-primary">
      <div className="flex justify-center flex-col items-center text-white">
        <p className="paragraph">{description}</p>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 lg:gap-10 gap-0">
          {products.map((product, index) => (
            <Link
              href={`${pageRoutes.contactForm(
                locale
              )}?subject=farm&product=${encodeURIComponent(product.name)}`}
              key={index}
            >
              <SpotlightCard key={index}>
                <CardContent
                  key={index}
                  icon={product.icon}
                  name={product.name}
                  description={product.description}
                  price={product.price}
                />
              </SpotlightCard>
            </Link>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
