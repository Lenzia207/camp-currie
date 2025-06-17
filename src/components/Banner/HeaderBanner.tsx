import { theme } from "@/config/theme";
import React from "react";

interface HeaderBannerProps {
  title: string;
  subTitle?: string;
  headerImage: string;
  heightClass?: string; // z.B. "h-64", "h-96"
  overlayOpacity?: number; // 0 bis 1
  className?: string;
}

export default function HeaderBanner({
  title,
  subTitle,
  headerImage,
  heightClass = "h-64 md:h-96",
  overlayOpacity = 0.5,
  className,
}: HeaderBannerProps) {
  const withSubTitle = subTitle
    ? "flex flex-col items-center justify-center gap-5"
    : "";

  return (
    <header
      className={`
        ${heightClass} w-full relative flex items-center justify-center
        overflow-hidden
      `}
    >
      {/* Hintergrundbild mit Blur und leichtem Scale zum Verbergen der Ränder */}
      <div
        className="
          absolute inset-0 bg-cover bg-center
          transform scale-105 blur-sm
        "
        style={{ backgroundImage: `url(${headerImage})` }}
      />

      {/* Schwarzes Overlay */}
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />

      {/* Inhalt */}
      <div className={withSubTitle}>
        {/* Titel */}
        <h1
          className={`relative md:text-6xl text-center text-white ${className}`}
          style={theme.font.titleLarge}
        >
          {title}
        </h1>

        {/* Sub-Titel */}
        {subTitle && (
          <h2
            className={`relative md:text-3xl text-center text-white ${className}`}
            style={theme.font.titleAnnie}
          >
            {subTitle}
          </h2>
        )}
      </div>
    </header>
  );
}
