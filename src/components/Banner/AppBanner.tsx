"use client";
import React, { JSX } from "react";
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
  const renderCards = (prefix: string): JSX.Element[] => {
    // Typ 1: Bild-Banner
    if (type === "image") {
      return data.map((item, idx) => (
        <Link
          key={`${prefix}-img-${idx}`}
          href={item.href ?? ""}
          className={`flex items-center ${classNameImage ?? ""}`}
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

    // Typ 2: Card-Href-Banner
    if ( href) {
      return data
        .map((item, idx) => (
          <Link
            key={`${prefix}-card-${idx}`}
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
        ))
        // hier alle "undefined" rausfiltern (würden entstehen, wenn href fehlt)
        .filter((el): el is JSX.Element => el !== undefined);
    }

    // **Ganz wichtig:** Default-Fall, damit niemals `undefined` zurückkommt
    return [];
  };

  const rounds = 2;
  const allRounds: JSX.Element[] = [];
  for (let i = 0; i < rounds; i++) {
    allRounds.push(...renderCards(`round-${i}`));
  }

  return (
    <div className="relative overflow-hidden">
      <div className="flex gap-6 animate-scroll">{allRounds}</div>
    </div>
  );
}
