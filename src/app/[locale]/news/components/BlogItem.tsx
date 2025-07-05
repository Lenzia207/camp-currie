"use client";

import AppButton from "@/components/ui/Buttons/AppButton";
import { pageRoutes } from "@/config/page-routes";
import { theme } from "@/config/theme";
import Image from "next/image";
import Link from "next/link";

interface BlogItemProps {
  title: string;
  category: string;
  description: string;
  imagePath: string;
  slug: string;
  buttonText: string;
  locale: string;
}

export default function BlogItem({
  title,
  category,
  description,
  imagePath,
  slug,
  buttonText,
  locale,
}: BlogItemProps) {
  return (
    <div className="flex flex-col md:flex-row gap-8 bg-white rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300">
      {/* Image container */}
      <div className="relative w-full md:w-1/2 aspect-[4/3]">
        <Image
          src={imagePath}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Content container */}
      <div className="flex flex-col justify-between p-6 md:w-1/2">
        <div>
          <span
            className="text-primary mb-2 block"
            style={theme.font.paragraphSemiBold}
          >
            {category}
          </span>
          <h2
            className="text-black line-clamp-2  mb-4"
            style={theme.font.titleMedium}
          >
            {title}
          </h2>
          <p className="mb-6 line-clamp-3 paragraph-sm lg:paragraph text-black">
            {description}
          </p>
        </div>
        <Link href={pageRoutes.newsDetail(locale, slug)}>
          <AppButton
            variant="general"
            text={buttonText}
            font="paragraphLight"
          />
        </Link>
      </div>
    </div>
  );
}
