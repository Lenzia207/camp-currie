import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
import { theme } from "@/config/theme";
import Image from "next/image";

interface DescriptionSectionProps {
  title: string;
  description: string;
  image: string;
}

export default function DescriptionSection({
  title,
  description,
  image,
}: DescriptionSectionProps) {
  return (
    <div className="py-20 px-10">
      <div className="flex justify-center">
        <TitleHeader title={title} />
      </div>

      <div className="flex gap-10 mt-10">
        <p className="flex-1 text-justify" style={theme.font.paragraph}>
          {description}
        </p>
        <div className="flex-1">
          <Image
            src={image}
            alt={title}
            width={1080}
            height={720}
            className="rounded-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}
