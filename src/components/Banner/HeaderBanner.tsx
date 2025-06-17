import { theme } from "@/config/theme";
import React from "react";

interface HeaderBannerProps {
  title: string;
  subTitle?: string;
  imageUrl: string;
  heightClass?: string; // z.B. "h-64", "h-96"
  overlayOpacity?: number; // 0 bis 1
  className?: string;
}

export default function HeaderBanner({
  title,
  subTitle,
  imageUrl,
  heightClass = "h-64 md:h-96",
  overlayOpacity = 0.5,
  className,
}: HeaderBannerProps) {
  const withSubTitle = subTitle
    ? "flex flex-col items-center justify-center gap-5"
    : "";
  return (
    <header
      className={`${heightClass} w-full relative flex items-center justify-center`}
    >
      <div
        className="absolute inset-0 blur-sm bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className={withSubTitle}>
        {/* Titel */}
        <h1
          className={`relative md:text-6xl text-center text-white ${className}`}
          style={theme.font.titleLarge}
        >
          {title}
        </h1>
        {/* Sub-Titel */}
        <h1
          className={`relative md:text-3xl text-center text-black ${className}`}
          style={theme.font.titleAnnie}
        >
          {subTitle ? subTitle : null}
        </h1>
      </div>
    </header>
  );
}
