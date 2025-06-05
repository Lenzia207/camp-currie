import React from "react";

type CurveType = "curve1" | "curve2";

interface CurvedPathProps {
  variant: CurveType;
  heightClass?: string;
}

const pathData: Record<CurveType, string> = {
  curve1: "M30,0 C30,80 70,40 75,100",
  curve2: "M75,0 C75,50 25,50 25,100",
};

export default function CurvedPath({
  variant,
  heightClass = "h-42",
}: CurvedPathProps) {
  return (
    <div
      className={`flex flex-col items-center overflow-visible ${heightClass}`}
    >
      <svg
        className="w-[200px] h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d={pathData[variant]}
          className="stroke-black opacity-25 stroke-1 fill-none"
        />
      </svg>
    </div>
  );
}
