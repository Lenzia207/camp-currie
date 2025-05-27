import type { LayerSpecification } from 'maplibre-gl';

export const googleStyle =
  "https://api.maptiler.com/maps/streets/style.json?key=eTLfMiUdMOhDTLyhOz62";

export const apiLink = "022614d013634dcfab5f3ad32bef22b3";
export const geoapifyStyle = `https://maps.geoapify.com/v1/styles/osm-carto/style.json?apiKey=${apiLink}`;

export const style: LayerSpecification = {
  id: "route",
  type: "line",
  source: "route",
  layout: {
    "line-join": "round",
    "line-cap": "round",
  },
  paint: {
    "line-color": "#33ADFFFF",
    "line-width": 4,
  },
} as const;
