"use client";
import React, { useRef, useState, useEffect, MouseEvent } from "react";
import areas, { Area } from "./data/mapType";

export default function InteractiveMap() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [dims, setDims] = useState<{ width: number; height: number } | null>(
    null
  );
  const [hovered, setHovered] = useState<Area | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  // Wenn das Bild geladen ist, seine nativen Abmessungen in den State schreiben
  const onImgLoad = () => {
    if (imgRef.current) {
      setDims({
        width: imgRef.current.naturalWidth,
        height: imgRef.current.naturalHeight,
      });
    }
  };

  // Falls das Bild schon im Cache liegt, beim ersten Render prüfen
  useEffect(() => {
    if (imgRef.current?.complete) onImgLoad();
  }, []);

  // Hilfsfunktion: "x1,y1,x2,y2,..." → "x1,y1 x2,y2 ..."
  const coordsToPoints = (coords: string) =>
    coords
      .split(",")
      .map((c) => c.trim())
      .reduce<string[]>((acc, cur, i) => {
        if (i % 2 === 0) acc.push(cur + ",");
        else acc[acc.length - 1] += cur;
        return acc;
      }, [])
      .join(" ");

  return (
    <div className="relative w-full">
      {/* Camp Currie Map */}
      <img
        ref={imgRef}
        src="/images/map/cc-google-map.png"
        alt="Grundstück"
        className="block w-full h-auto"
        onLoad={onImgLoad}
      />

      {/* Erst SVG-Overlay rendern, wenn wir Width/Height kennen */}
      {dims && (
        <svg
          viewBox={`0 0 ${dims.width} ${dims.height}`}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
        >
          {areas.map((area) => (
            <polygon
              key={area.id}
              points={coordsToPoints(area.coords)}
              fill="rgba(255,255,255,0.5)"
              stroke="rgba(255,0,0,0.5)"
              strokeWidth={2}
              // Marker, dass wir Pointer‐Events im SVG haben wollen
              style={{ pointerEvents: "all", cursor: "pointer" }}
              onMouseEnter={(e: MouseEvent<SVGPolygonElement>) => {
                setHovered(area);
                // Tooltip‐Position relativ zum SVG
                const rect =
                  e.currentTarget.ownerSVGElement!.getBoundingClientRect();
                setTooltipPos({
                  x: e.clientX - rect.left + 5,
                  y: e.clientY - rect.top + 5,
                });
              }}
              onMouseLeave={() => setHovered(null)}
              onClick={() => alert(`Du hast ${area.title} geklickt!`)}
            />
          ))}

          {/* Tooltip via foreignObject */}
          {hovered && (
            <foreignObject
              x={tooltipPos.x}
              y={tooltipPos.y}
              width={100}
              height={30}
            >
              <div className="bg-white text-black text-xs p-1 rounded border">
                {hovered.title}
              </div>
            </foreignObject>
          )}
        </svg>
      )}
    </div>
  );
}
