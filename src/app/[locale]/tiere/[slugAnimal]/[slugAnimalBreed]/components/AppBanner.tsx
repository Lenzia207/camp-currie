"use client";
import React from "react";
import Link from "next/link";
import AppCard from "@/components/Cards/AppCards";
import Image from "next/image";

interface AppCardProps {
  image: string;
  name: string;
  href?: string;
  slug?: string;
}
interface AppBannerProps {
  data: AppCardProps[];
  href?: string;
  type?: string;
}

export default function AppBanner({ data, href, type }: AppBannerProps) {
  const renderCards = (prefix: string) => {
    if (type === "image") {
      return data.map((item, index) => (

        <Link key={index} href={item.href ?? ""} className="mt-20">
          <Image src={item.image} alt={item.name} width={200} height={90} />
        </Link>
      ));
    }

    return data.map((item, index) => {
      if (!href) return;
      return (
        <Link
          key={`${prefix}-${index}`}
          href={href! + item.slug}
          className="flex-shrink-0"
        >
          <AppCard
            variant="image"
            image={item.image}
            title={item.name}
            titleSize="small"
          />
        </Link>
      );
    });
  };

  return (
    <div className="relative overflow-hidden pb-20">
      <div className="flex gap-6 animate-scroll">
        {/* First round */}
        {renderCards("first")}

        {/* Duplicated round for loop effect */}
        {renderCards("second")}
      </div>
    </div>
  );
}
