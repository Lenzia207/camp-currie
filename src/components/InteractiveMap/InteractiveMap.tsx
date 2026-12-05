"use client";
import React, {
  useRef,
  useState,
  useEffect,
  MouseEvent,
  ReactNode,
} from "react";
import { Area } from "@/app/[locale]/haus-und-hof/data/mapType";
import InfoChip from "./InfoChip";
import coordsToPoints from "./utils/utils";
import Image from "next/image";

interface InteractiveMapProps {
  mapImage: string;
  polygonAreas: Area[];
  /** Source attribution shown directly on the map image (licence requirement). */
  attribution?: ReactNode;
}

export default function InteractiveMap({
  mapImage,
  polygonAreas,
  attribution,
}: InteractiveMapProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [dims, setDims] = useState<{ width: number; height: number } | null>(
    null
  );
  const [hovered, setHovered] = useState<Area | null>(null);
  const [clicked, setClicked] = useState<Area | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [isMobile, setIsMobile] = useState(false);

  // Detect if device is mobile
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth <= 768 || "ontouchstart" in window);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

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
      if (!isMobile) {
        setHovered(area);
        // tooltip position relative to the SVG - positioned above the cursor
        const rect = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
        setTooltipPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top - 10, // Position 10px above the cursor
        });
      }
    };
  }

  function onMouseMove(area: Area) {
    return (e: MouseEvent<SVGPolygonElement>) => {
      if (!isMobile && hovered?.id === area.id) {
        // Update tooltip position as mouse moves
        const rect = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
        setTooltipPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top - 10,
        });
      }
    };
  }

  function onClick(area: Area) {
    return (e: MouseEvent<SVGPolygonElement>) => {
      if (isMobile) {
        if (clicked?.id === area.id) {
          // If same area clicked again, hide tooltip
          setClicked(null);
        } else {
          // Show tooltip for new area
          setClicked(area);

          // Get the SVG's bounding rectangle
          const svgRect =
            e.currentTarget.ownerSVGElement!.getBoundingClientRect();

          // Calculate position relative to the SVG's viewBox
          const svgElement = e.currentTarget.ownerSVGElement!;
          const viewBox = svgElement.viewBox.baseVal;

          // Convert client coordinates to SVG coordinates
          const x =
            ((e.clientX - svgRect.left) / svgRect.width) * viewBox.width;
          const y =
            ((e.clientY - svgRect.top) / svgRect.height) * viewBox.height;

          setTooltipPos({
            x: x,
            y: y - 50, // Position above the click point
          });
        }
      }
    };
  }

  return (
    <div className="relative w-full">
      {/* Camp Currie Map */}
      <Image
        ref={imgRef}
        src={mapImage}
        alt="Luftbild des Hofgeländes von Camp Currie"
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
              fill={area.color}
              opacity={
                (isMobile ? clicked?.id === area.id : hovered?.id === area.id)
                  ? 0.8
                  : 0.4
              }
              // Pointer events enabled for hover and click
              style={{
                pointerEvents: "all",
                cursor: "pointer",
              }}
              stroke={area.color}
              strokeWidth="12"
              strokeLinejoin="round"
              strokeLinecap="round"
              onMouseEnter={onHover(area)}
              onMouseMove={onMouseMove(area)}
              onMouseLeave={() => !isMobile && setHovered(null)}
              onClick={onClick(area)}
            />
          ))}

          {/* Render Info when hovered (desktop) or clicked (mobile) */}
          {((!isMobile && hovered) || (isMobile && clicked)) && (
            <InfoChip
              x={tooltipPos.x}
              y={tooltipPos.y}
              title={isMobile ? clicked?.title || "" : hovered?.title || ""}
            />
          )}
        </svg>
      )}

      {attribution && (
        <span className="absolute bottom-1 right-2 z-10 rounded bg-white/80 px-1 text-[11px] text-gray-800">
          {attribution}
        </span>
      )}
    </div>
  );
}
