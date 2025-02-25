export const addMarker = (
  mapInstance: any,
  id: string,
  data: any,
  color: string
) => {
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
        "circle-radius": 6,
        "circle-color": color,
      },
    });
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

// Beim Suchen wird die Geoapify-Geocoding-API genutzt, um den Startpunkt zu ermitteln.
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
    // Nutze den autocomplete-Endpunkt, um präzisere Adressvorschläge zu erhalten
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
