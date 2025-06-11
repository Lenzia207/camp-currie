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
  classNameImage?: string;
}

export default function AppBanner({
  data,
  href,
  type,
  classNameImage,
}: AppBannerProps) {
  const renderCards = (prefix: string) => {
    if (type === "image") {
      return data.map((item, index) => (
        <Link
          key={index}
          href={item.href ?? ""}
          className={`flex items-center ${classNameImage ?? undefined}`}
        >
          <div className="relative h-20 w-40">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-contain"
            />
          </div>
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
    <div className="relative overflow-hidden">
      <div className="flex gap-6 animate-scroll">
        {/* First round */}
        {renderCards("first")}

        {/* Duplicated round for loop effect */}
        {renderCards("second")}
      </div>
    </div>
  );
}
