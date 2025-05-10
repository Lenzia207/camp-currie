"use client";
import { ReactNode } from "react";

interface AppButtonProps {
  [key: string]: unknown;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  text: ReactNode;
  disabled?: boolean;
}

export default function AppButton({
  onClick,
  type = "button",
  text,
  disabled,
  ...props
}: AppButtonProps) {
  return (
    <button
      onClick={onClick}
      className="bg-primary hover:bg-black mt-auto text-white font-semibold py-3 w-full rounded-full"
      disabled={disabled}
      type={type}
      {...props}
    >
      {text}
    </button>
  );
}
