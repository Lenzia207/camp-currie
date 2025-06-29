interface ArrowButtonProps {
  type: "left" | "right";
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function ArrowButton({ type, onClick }: ArrowButtonProps) {
  const isLeft = type === "left";

  return (
    <button
      onClick={onClick}
      className={`absolute ${
        isLeft ? "left-4" : "right-4"
      } z-60 text-white hover:text-gray-300 transition-colors duration-200`}
      aria-label={isLeft ? "Previous image" : "Next image"}
    >
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={isLeft ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"}
        />
      </svg>
    </button>
  );
}
