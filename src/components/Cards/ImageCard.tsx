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
    titleSize === "small"
      ? theme.font.titleMediumSmall
      : theme.font.titleMedium;

  const CardContent = (
    <div className="flex flex-col bg-white rounded-2xl w-full max-w-none h-full shadow-md overflow-hidden hover:shadow-2xl transition-shadow duration-200">
      <div className="relative h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover rounded-t-2xl"
        />
      </div>
      <div className="text-center w-full">
        <h2 className="py-6 lg:py-8 px-6 lg:px-10 text-black" style={titleStyle}>
          {title}
        </h2>

        {description && (
          <div
            className="items-center mx-4 lg:mx-5 mt-2 mb-6 lg:mb-10 text-black"
            style={theme.font.paragraphLight}
          >
            {description}
          </div>
        )}
      </div>
    </div>
  );

  return href ? (
    <a href={href} rel="noopener noreferrer">
      {CardContent}
    </a>
  ) : (
    CardContent
  );
}
