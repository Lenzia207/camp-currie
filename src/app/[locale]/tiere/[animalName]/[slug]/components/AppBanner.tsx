"use client";
import React from "react";
import Link from "next/link";
import AppCard from "@/components/Cards/AppCards";

interface AppCardProps {

  image: string;
  name: string;
  slug: string;

}
interface AppBannerProps {
  data: AppCardProps[];
  href: string;
}

export default function AppBanner({ data, href }: AppBannerProps) {
  const renderCards = (prefix: string) => {
    return data.map((item, index) => (
      <Link
        key={`${prefix}-${index}`}
        href={href + item.slug}
        className="flex-shrink-0"
      >
        <AppCard
          variant="image"
          image={item.image}
          title={item.name}
          titleSize="small"
        />
      </Link>
    ));
  };

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="flex gap-6 animate-scroll">
        {/* First round */}
        {renderCards('first')}

        {/* Duplicated round for loop effect */}
        {renderCards('second')}
      </div>
    </div>
  );
}
