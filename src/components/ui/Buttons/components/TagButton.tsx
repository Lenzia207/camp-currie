"use client";
import { theme } from "@/config/theme";
import { ReactNode } from "react";

interface TagButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

export default function TagButton({
  text,
  className,
  onClick,
}: TagButtonProps) {
  return (
    <button
      key={text}
      onClick={onClick}
      className={`px-4 py-2 rounded-full transition-colors` + ` ${className} `}
      style={theme.font.paragraphSemiBold}
    >
      {text}
    </button>
  );
}
