"use client";
import React from "react";
import { useEffect } from "react";

interface OverlayScreenProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export default function OverlayScreen({
  isOpen,
  onClose,
  children,
}: OverlayScreenProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-modal="true"
    >
      {/* Semi-transparent backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={(e) => e.stopPropagation()}
      />

      {/* Modal Container with max height and scrollable content */}
      <div className="relative bg-white rounded-xl shadow-2xl w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto m-4 z-50">
        {/* Close button */}
        <button
          className="absolute top-4 right-4 bg-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 transition-colors"
          onClick={onClose}
        >
          <span className="text-2xl leading-none">&times;</span>
        </button>

        {/* Content wrapper with padding */}
        {children}
      </div>
    </div>
  );
}
