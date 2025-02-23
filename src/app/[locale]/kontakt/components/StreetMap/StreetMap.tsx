"use client";
import * as React from "react";
import { Map } from "@vis.gl/react-maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { style } from "./StreetMapStyle";

export default function StreetMap() {
  return (
    <Map
      initialViewState={{
        longitude: 14.888307584002954,
        latitude: 48.39249407303816,
        zoom: 15,
      }}
      style={{ width: 600, height: 400 }}
      mapStyle={style}
      
    />
  );
}
