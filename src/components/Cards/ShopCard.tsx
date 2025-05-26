import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";
import Image from "next/image";
import Divider from "../ui/Divider/Divider";
import { style } from "@/app/[locale]/kontakt/components/StreetMap/StreetMapStyle";

interface ShopCardProps {
  href?: string | null;
  variant: "shop";
  image: string;
  title: string;
  product: string;
  badgeText: string;
  price: string;
}

export function ShopCard({
  href,
  image,
  title,
  product,
  badgeText,
  price,
}: ShopCardProps) {
  const colorBadge = badgeText === "Auf Bestellung" ? "yellow" : "black";

  const CardContent = (
    <div className=" max-w-[400px] bg-white rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-200">
      <Image
        src={image}
        alt={title}
        height={262}
        width={400}
        className="block object-cover rounded-t-2xl"
      />

      <div className="flex flex-col py-5 gap-2">
        <h2
          className="text-black text-center"
          style={theme.font.paragraphLight}
        >
          {title}
        </h2>
        <h2 className="text-black text-center" style={theme.font.titleMedium}>
          {product}
        </h2>
      </div>

      <Divider className="px-5" color="bg-black" />

      {/* Price Section */}
      <div className="flex items-center justify-between gap-6 px-5 py-5">
        {/* Badge */}
        <div
          className={`bg-${colorBadge} text-white px-6 py-2 rounded-r-lg`}
          style={theme.font.paragraphSemiBold}
        >
          {badgeText}
        </div>

        {/* Preis */}
        <div className="text-black" style={theme.font.paragraph}>{price}</div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {CardContent}
    </a>
  ) : (
    CardContent
  );
}
