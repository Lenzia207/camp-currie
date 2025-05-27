"use client";
import * as React from "react";
import { useState, useEffect, useCallback } from "react";
import { Map } from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import maplibregl, { Map as MapLibreGLMap, GeoJSONSource } from "maplibre-gl";
import type { Feature, FeatureCollection, LineString, MultiLineString } from 'geojson';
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

type RouteFeature = Feature<LineString | MultiLineString>;

interface RouteData extends FeatureCollection {
  features: RouteFeature[];
}

const fetchRouteAndAddLayer = async (
  mapInstance: MapLibreGLMap,
  userStartLocation: { longitude: number; latitude: number },
  destinationCampCurrie: { longitude: number; latitude: number }
) => {
  try {
    const routeUrl = `https://api.geoapify.com/v1/routing?waypoints=${userStartLocation.latitude},${userStartLocation.longitude}|${destinationCampCurrie.latitude},${destinationCampCurrie.longitude}&mode=drive&apiKey=${apiLink}&format=geojson`;
    const res = await fetch(routeUrl);
    const data: RouteData = await res.json();

    if (!data.features?.length) {
      console.error("No route found:", data);
      return;
    }

    const geometry = data.features[0].geometry;
    const sanitizedCoordinates = extractAndSanitizeCoordinates(geometry);
    const bounds = createBoundsFromCoordinates(sanitizedCoordinates, maplibregl);
    mapInstance.fitBounds(bounds, { padding: 20 });

    const routeFeature: RouteFeature = {
      type: "Feature",
      geometry: data.features[0].geometry,
      properties: {}
    };

    if (mapInstance.getSource("route")) {
      const routeSource = mapInstance.getSource("route") as GeoJSONSource;
      routeSource.setData(routeFeature);
    } else {
      mapInstance.addSource("route", {
        type: "geojson",
        data: routeFeature
      });
      mapInstance.addLayer(style);
    }

    const startMarkerGeoJson = createMarkerGeoJson(
      userStartLocation.longitude,
      userStartLocation.latitude
    );
    const destinationMarkerGeoJson = createMarkerGeoJson(
      destinationCampCurrie.longitude,
      destinationCampCurrie.latitude
    );

    addMarker(mapInstance, "startMarker", startMarkerGeoJson, "#F84C4C");
    addMarker(mapInstance, "destinationMarker", destinationMarkerGeoJson, "#2DC4B2");
  } catch (error) {
    console.error("Error fetching route:", error);
  }
};

export default function StreetMap() {
  const [userStartLocation, setUserStartLocation] = useState<{
    longitude: number;
    latitude: number;
  } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapInstance, setMapInstance] = useState<MapLibreGLMap | null>(null);

  const memoizedFetchRoute = useCallback(
    (mapInstance: MapLibreGLMap) => {
      if (userStartLocation) {
        fetchRouteAndAddLayer(mapInstance, userStartLocation, destinationCampCurrie);
      }
    },
    [userStartLocation]
  );

  useEffect(() => {
    if (mapInstance && userStartLocation) {
      memoizedFetchRoute(mapInstance);
    } else if (mapInstance && !userStartLocation) {
      const destinationMarkerGeoJson = createMarkerGeoJson(
        destinationCampCurrie.longitude,
        destinationCampCurrie.latitude
      );
      addMarker(mapInstance, "destinationMarker", destinationMarkerGeoJson, "#E94B4BFF", 5);
    }
  }, [userStartLocation, mapInstance, memoizedFetchRoute]);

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
