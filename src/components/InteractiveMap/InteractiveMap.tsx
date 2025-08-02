"use client";
import React, { useRef, useState, useEffect, MouseEvent } from "react";
import { Area } from "@/app/[locale]/haus-und-hof/data/mapType";
import InfoChip from "./InfoChip";
import coordsToPoints from "./utils/utils";
import Image from "next/image";

interface InteractiveMapProps {
  mapImage: string;
  polygonAreas: Area[];
}

export default function InteractiveMap({
  mapImage,
  polygonAreas,
}: InteractiveMapProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [dims, setDims] = useState<{ width: number; height: number } | null>(
    null
  );
  const [hovered, setHovered] = useState<Area | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // when Image is loaded,  write its natural dimensions to state
  const onImgLoad = () => {
    if (imgRef.current) {
      setDims({
        width: imgRef.current.naturalWidth,
        height: imgRef.current.naturalHeight,
      });
    }
  };

  // if the image is already cached, check on first render
  useEffect(() => {
    if (imgRef.current?.complete) onImgLoad();
  }, []);

  function onHover(area: Area) {
    return (e: MouseEvent<SVGPolygonElement>) => {
      setHovered(area);
      // tooltip position relative to the SVG
      const rect = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
      setTooltipPos({
        x: e.clientX - rect.left + 5,
        y: e.clientY - rect.top + 5,
      });
    };
  }

  return (
    <div className="relative w-full">
      {/* Camp Currie Map */}
      <Image
        ref={imgRef}
        src={mapImage}
        alt="Grundstück"
        className="block w-full h-auto"
        onLoad={onImgLoad}
        width={1280}
        height={720}
      />

      {/* Render SVG overlay only when we know width/height */}
      {dims && (
        <svg
          viewBox={`0 0 ${dims.width} ${dims.height}`}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
        >
          {polygonAreas.map((area) => (
            <polygon
              key={area.id}
              points={coordsToPoints(area.coords)}
              fill="rgba(255,255,255,0.5)"
              // Pointer events enabled for hover and click
              style={{ pointerEvents: "all", cursor: "pointer" }}
              onMouseEnter={onHover(area)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {}}
            />
          ))}

          {/* Render Info when hovered */}
          {hovered && (
            <InfoChip x={tooltipPos.x} y={tooltipPos.y} title={hovered.title} />
          )}
        </svg>
      )}
    </div>
  );
}
