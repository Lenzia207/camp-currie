"use client";
import { theme } from "@/config/theme";
import { ReactNode } from "react";

interface GeneralButtonProps {
  [key: string]: unknown;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  text: ReactNode;
  disabled?: boolean;
}

export default function GeneralButton({
  onClick,
  type = "button",
  text,
  disabled,
  ...props
}: GeneralButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-primary hover:bg-black mt-auto text-white py-3 w-full rounded-full"
      style={theme.font.titleSmall}
      disabled={disabled}
      type={type}
      {...props}
    >
      {text}
    </button>
  );
}
