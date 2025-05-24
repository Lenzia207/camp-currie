import { getIconByName } from "@/app/utils";
import { theme } from "@/config/theme";
import Image from "next/image";

interface ImageCardProps {
  href?: string | null;
  image: string;
  title: string;
  description: string | React.ReactNode;
}

export function ImageCard({ href, image, title, description }: ImageCardProps) {
  const CardContent = (
    <div className=" max-w-[400px] bg-white rounded-2xl shadow-2xl ">
      <Image
        src={image}
        alt={title}
        height={262}
        width={400}
        className="block object-cover rounded-t-2xl"
      />
      <div className="p-5 text-center max-w-sm ">
        <h2 className="pb-8 pt-7 text-black" style={theme.font.titleMedium}>
          {title}
        </h2>
        <div
          className="flex flex-col items-center mt-2 text-black"
          style={theme.font.paragraphLight}
        >
          {description}
        </div>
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
