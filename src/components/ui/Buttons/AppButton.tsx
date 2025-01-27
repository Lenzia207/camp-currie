"use client";
import { ReactNode } from 'react';

interface AppButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  [key: string]: unknown;
}

export default function AppButton({ children, onClick, disabled, type, ...props }: AppButtonProps) {
    return (
      <button
        onClick={onClick}
        className={`w-full flex-grow bg-green-600 text-white rounded-full py-4`}
        disabled={disabled}
        type={type}
        {...props}
      >
        {children}
      </button>     
    );
}