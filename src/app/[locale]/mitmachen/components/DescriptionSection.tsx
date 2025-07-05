import TitleHeader from "@/components/ui/TitleHeader/TitleHeader";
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
    <div className="py-6 lg:py-20 px-6 lg:px-10">
      <TitleHeader title={title} centred />

      <div className="flex flex-col lg:flex-row gap-10 mt-10">
        <p className="flex-1 text-justify paragraph-sm lg:paragraph">{description}</p>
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
