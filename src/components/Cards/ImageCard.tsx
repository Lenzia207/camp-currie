import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";
import Image from "next/image";

interface ImageCardProps {
  href?: string | null;
  image: string;
  title: string;
  titleSize?: "medium" | "small";
  description?: string | React.ReactNode;
}

export function ImageCard({
  href,
  image,
  title,
  titleSize,
  description,
}: ImageCardProps) {
  const titleStyle =
    titleSize === "small" ? theme.font.titleMediumSmall : theme.font.titleMedium;

  const CardContent = (
    <div className=" max-w-[400px] bg-white rounded-2xl shadow-md hover:shadow-2xl transition-shadow duration-200">
      <Image
        src={image}
        alt={title}
        height={262}
        width={400}
        className="block object-cover rounded-t-2xl"
      />
      <div className="py-5 px-2 text-center max-w-sm ">
        <h2 className="pb-8 pt-7 text-black" style={titleStyle}>
          {title}
        </h2>

        {description != null ? (
          <div
            className="flex flex-col items-center mt-2 text-black"
            style={theme.font.paragraphLight}
          >
            {description}
          </div>
        ) : null}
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
