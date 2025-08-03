import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import MarkerLayer from "./MarkerLayer";
import PolygonLayer from "./PolygonLayer";
import useSpatialData from "../hooks/useSpatialData";

const MapContainer = ({ onFeatureSelect }) => {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const { data } = useSpatialData();

  mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

  useEffect(() => {
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [77.5946, 12.9716],
      zoom: 10,
    });

    mapRef.current.on("click", (e) => {
      const features = mapRef.current.queryRenderedFeatures(e.point);
      if (features.length) {
        onFeatureSelect(features[0]);
      }
    });

    return () => mapRef.current.remove();
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.on("mouseenter", "polygon-fill", () => {
      map.getCanvas().style.cursor = "pointer";
    });

    map.on("mouseleave", "polygon-fill", () => {
      map.getCanvas().style.cursor = "";
    });

    map.on("click", "polygon-fill", (e) => {
      const feature = e.features?.[0];
      if (feature) {
        onFeatureSelect(feature);
      }
    });
  }, []);

  useEffect(() => {
    if (!mapRef.current || !data) return;
    MarkerLayer(mapRef.current, data);
    PolygonLayer(mapRef.current, data);
  }, [data]);

  return <div ref={mapContainer} style={{ height: "100vh", width: "100%" }} />;
};

export default MapContainer;
