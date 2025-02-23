"use client"
import * as React from "react";
import { Map } from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

export default function StreetMap() {
  return (
    <Map
      initialViewState={{
        longitude: 48.39249407303816,
        latitude: 14.888307584002954,
        zoom: 3.5,
      }}
      style={{ width: 600, height: 400 }}
      mapStyle="https://demotiles.maplibre.org/style.json"
    />
  );
}
