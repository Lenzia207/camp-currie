export const addMarker = (
  mapInstance: any,
  id: string,
  data: any,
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
    // Warte auf das "load"-Event, um sicherzustellen, dass der Stil fertig geladen ist
    mapInstance.once("load", addMarkerInternal);
  }
};


export const createMarkerGeoJson = (longitude: number, latitude: number) => {
  return {
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [longitude, latitude],
    },
  };
};

export const extractAndSanitizeCoordinates = (geometry: any) => {
  let coords = geometry.coordinates;
  if (geometry.type === "MultiLineString") {
    coords = coords[0];
  }

  return coords.map((coord: any) => [Number(coord[0]), Number(coord[1])]);
};

export const createBoundsFromCoordinates = (
  coordinates: [number, number][],
  maplibregl: any
): maplibregl.LngLatBounds => {
  let bounds = new maplibregl.LngLatBounds(
    coordinates[0],
    coordinates[0]
  );
  
  coordinates.forEach((coord: [number, number]) => {
    bounds.extend(coord);
  });

  return bounds;
};

// get the route from the user's start location to the destination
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
    // Use the autocomplete API to get the coordinates of the search query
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
