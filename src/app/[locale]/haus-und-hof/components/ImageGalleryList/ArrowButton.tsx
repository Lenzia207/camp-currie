import { ChevronLeft, ChevronRight } from "lucide-react";

interface ArrowButtonProps {
  onClick: () => void;
  direction: "left" | "right";
}

export default function ArrowButton({ onClick, direction }: ArrowButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`
        absolute ${direction === "left" ? "left-4" : "right-4"} 
        top-1/2 -translate-y-1/2 
        bg-black/30 hover:bg-black/70 
        text-white p-2 rounded-full 
        transition-colors duration-200
      `}
      aria-label={`${direction === "left" ? "Previous" : "Next"} image`}
    >
      {direction === "left" ? (
        <ChevronLeft className="w-6 h-6" />
      ) : (
        <ChevronRight className="w-6 h-6" />
      )}
    </button>
  );
}
