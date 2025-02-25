"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import { Map } from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import maplibregl from "maplibre-gl";
import { apiLink, geoapifyStyle, style } from "./StreetMapStyle";
import {
  addMarker,
  createBoundsFromCoordinates,
  createMarkerGeoJson,
  extractAndSanitizeCoordinates,
  handleSearch,
} from "./StreetMapService";

const destinationCampCurrie = {
  longitude: 14.888307584002954,
  latitude: 48.39249407303816,
};

export default function StreetMap() {
  // Startpunkt zunächst als null
  const [userStartLocation, setUserStartLocation] = useState<{
    longitude: number;
    latitude: number;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapInstance, setMapInstance] = useState<any>(null);

  const fetchRouteAndAddLayer = async (mapInstance: any) => {
    // Falls der Startpunkt noch nicht definiert wurde, beenden wir die Funktion.
    if (!userStartLocation) {
      console.error("Kein Startpunkt definiert.");
      return;
    }

    try {
      const routeUrl = `https://api.geoapify.com/v1/routing?waypoints=${userStartLocation.latitude},${userStartLocation.longitude}|${destinationCampCurrie.latitude},${destinationCampCurrie.longitude}&mode=drive&apiKey=${apiLink}&format=geojson`;
      const res = await fetch(routeUrl);
      const data = await res.json();

      console.log("Route URL:", routeUrl);

      if (!data.features || data.features.length === 0) {
        console.error("Keine Route gefunden:", data);
        return;
      } else {
        console.log("Route gefunden");
      }

      const geometry = data.features[0].geometry;
      const sanitizedCoordinates = extractAndSanitizeCoordinates(geometry);

      // Erstelle die Bounds, damit die gesamte Route sichtbar ist
      const bounds = createBoundsFromCoordinates(sanitizedCoordinates, maplibregl);
      mapInstance.fitBounds(bounds, { padding: 20 });

      // Route als GeoJSON-Feature hinzufügen
      if (mapInstance.getSource("route")) {
        (mapInstance.getSource("route") as any).setData(data);
      } else {
        mapInstance.addSource("route", {
          type: "geojson",
          data: data,
        });
        mapInstance.addLayer(style);
      }

      // Marker for start und destination as GeoJSON-Feature
      const startMarkerGeoJson = createMarkerGeoJson(
        userStartLocation.longitude,
        userStartLocation.latitude
      );

      const destinationMarkerGeoJson = createMarkerGeoJson(
        destinationCampCurrie.longitude,
        destinationCampCurrie.latitude
      );

      // Add markers for start and destination
      addMarker(mapInstance, "startMarker", startMarkerGeoJson,"#F84C4C");
      addMarker(
        mapInstance,
        "destinationMarker",
        destinationMarkerGeoJson,
        "#2DC4B2"        
      );
    } catch (error) {
      console.error("Error fetching route:", error);
    }
  };

  // Update route when userStartLocation changes
  useEffect(() => {
    if (mapInstance && userStartLocation) {
      fetchRouteAndAddLayer(mapInstance);
      return;
    } 

    if (mapInstance && !userStartLocation) {
      const destinationMarkerGeoJson = createMarkerGeoJson(
        destinationCampCurrie.longitude,
        destinationCampCurrie.latitude
      );
      addMarker(mapInstance, "destinationMarker", destinationMarkerGeoJson, "#E94B4BFF", 5);
    } 

  }, [userStartLocation, mapInstance]);

  // Use destinationCampCurrie as fallback, if userStartLocation is not defined
  const initialView = userStartLocation
    ? {
        longitude: userStartLocation.longitude,
        latitude: userStartLocation.latitude,
        zoom: 15,
      }
    : {
        longitude: destinationCampCurrie.longitude,
        latitude: destinationCampCurrie.latitude,
        zoom: 14.5,
        
      };

  return (
    <div className="relative w-full h-[600px]">
      <Map
        ref={(ref) => {
          if (ref) {
            const m = ref.getMap();
            setMapInstance(m);
          }
        }}
        initialViewState={initialView}
        style={{ width: "100%", height: "100%" }}
        mapStyle={geoapifyStyle}
      />
      <div className="absolute top-2 left-2 z-10 bg-white bg-opacity-80 p-2 rounded">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Startadresse eingeben"
          className="mr-2 p-1 border rounded"
        />
        <button
          onClick={() => handleSearch(searchQuery, apiLink, setUserStartLocation)}
          className="p-1 bg-blue-500 text-white rounded"
        >
          Suchen
        </button>
      </div>
    </div>
  );
}
