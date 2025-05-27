import { Map as MapLibreGLMap, LngLatBounds } from 'maplibre-gl';
import type { Feature, Point, LineString, MultiLineString, Position } from 'geojson';

export const createMarkerGeoJson = (longitude: number, latitude: number): Feature<Point> => {
  return {
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [longitude, latitude]
    },
    properties: {}
  };
};

export const extractAndSanitizeCoordinates = (geometry: LineString | MultiLineString): Position[] => {
  if (geometry.type === "MultiLineString") {
    return geometry.coordinates[0];
  }
  return geometry.coordinates;
};

export const createBoundsFromCoordinates = (
  coordinates: Position[],
  maplibregl: typeof import('maplibre-gl')
): LngLatBounds => {
  const bounds = new maplibregl.LngLatBounds(
    coordinates[0] as [number, number],
    coordinates[0] as [number, number]
  );
  
  coordinates.forEach((coord) => {
    bounds.extend(coord as [number, number]);
  });

  return bounds;
};

export const addMarker = (
  mapInstance: MapLibreGLMap,
  id: string,
  data: Feature<Point>,
  color: string,
  radius?: number 
) => {
  const addMarkerInternal = () => {
    if (!mapInstance.getSource(id)) {
      mapInstance.addSource(id, {
        type: "geojson",
        data: data,
      });
      mapInstance.addLayer({
        id: id,
        type: "circle",
        source: id,
        paint: {
          "circle-radius": radius ?? 6,
          "circle-color": color,
        },
      });
    }
  };

  if (mapInstance.isStyleLoaded && mapInstance.isStyleLoaded()) {
    addMarkerInternal();
  } else {
    mapInstance.once("load", addMarkerInternal);
  }
};

export const handleSearch = async (
  searchQuery: string,
  apiKey: string,
  setUserStartLocation: (location: {
    longitude: number;
    latitude: number;
  }) => void
) => {
  if (searchQuery.trim() === "") return;

  try {
    const geocodeUrl = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      searchQuery
    )}&limit=5&apiKey=${apiKey}`;

    const res = await fetch(geocodeUrl);
    const data = await res.json();
    if (data.features && data.features.length > 0) {
      const coords = data.features[0].geometry.coordinates;
      setUserStartLocation({
        longitude: Number(coords[0]),
        latitude: Number(coords[1]),
      });
    } else {
      console.error("Keine Ergebnisse gefunden.");
    }
  } catch (error) {
    console.error("Fehler beim Geocoding:", error);
  }
};
