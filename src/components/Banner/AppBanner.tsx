"use client";
import React, { JSX, useEffect, useRef, useState } from "react";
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
  // Always call hooks in the same order - move to top of component
  const containerRef = useRef<HTMLDivElement>(null);
  const [duplicateCount, setDuplicateCount] = useState(2);

  // Calculate how many duplicates we need based on screen width
  useEffect(() => {
    // Early return if no data to prevent errors
    if (!data || data.length === 0) {
      return;
    }

    const updateDuplicateCount = () => {
      const container = containerRef.current;
      if (container && typeof window !== 'undefined') {
        // We need at least enough items to fill the screen twice (for seamless loop)
        const minDuplicates = Math.ceil(
          (window.innerWidth * 2) / (data.length * 200)
        );
        setDuplicateCount(Math.max(2, minDuplicates));
      }
    };

    // Update initially and on resize
    updateDuplicateCount();
    
    if (typeof window !== 'undefined') {
      window.addEventListener("resize", updateDuplicateCount);
      return () => window.removeEventListener("resize", updateDuplicateCount);
    }
  }, [data]); // Include the full data dependency

  const renderCards = (prefix: string): JSX.Element[] => {
    // Early return if no data
    if (!data || data.length === 0) {
      return [];
    }

    // Typ 1: Bild-Banner
    if (type === "image") {
      return data.map((item, idx) => (
        <Link
          key={`${prefix}-img-${idx}`}
          href={item.href ?? ""}
          className={`flex items-center ${classNameImage ?? ""}`}
        >
          <div className="relative h-20 w-40 flex-shrink-0">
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
    if (href) {
      return (
        data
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
          .filter((el): el is JSX.Element => el !== undefined)
      );
    }
    // fallback if no type matches
    return [];
  };

  // Create enough duplicates of the items to ensure seamless scrolling
  const allCards: JSX.Element[] = [];
  
  // Only create duplicates if we have data
  if (data && data.length > 0) {
    for (let i = 0; i < duplicateCount; i++) {
      allCards.push(...renderCards(`round-${i}`));
    }
  }

  // Early return if no data
  if (!data || data.length === 0) {
    return (
      <div className="relative overflow-hidden" ref={containerRef}>
        <div className="flex gap-6 p-4">
          <p className="text-gray-500">No items to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden" ref={containerRef}>
      <div className="flex gap-6 animate-scroll">
        {allCards}
        {/* Add the first set again to ensure seamless loop */}
        {renderCards("seamless-end")}
      </div>
    </div>
  );
}
