import mapboxgl from "mapbox-gl";

const PolygonLayer = (map, geoJson) => {
  const polygonFeatures = {
    ...geoJson,
    features: geoJson.features.filter((f) =>
      ["Polygon", "MultiPolygon"].includes(f.geometry.type)
    ),
  };

  if (map.getSource("polygon-layer")) return;

  map.addSource("polygon-layer", {
    type: "geojson",
    data: polygonFeatures,
  });

  map.addLayer({
    id: "polygon-fill",
    type: "fill",
    source: "polygon-layer",
    paint: {
      "fill-color": [
        "interpolate",
        ["linear"],
        ["get", "density"],
        0,
        "#ffffcc",
        10,
        "#ffeda0",
        20,
        "#feb24c",
        50,
        "#f03b20",
        100,
        "#bd0026",
      ],
      "fill-opacity": 0.7,
    },
  });

  map.addLayer({
    id: "polygon-outline",
    type: "line",
    source: "polygon-layer",
    paint: {
      "line-color": "#000",
      "line-width": 1,
    },
  });

  map.on("click", "polygon-fill", (e) => {
    const feature = e.features?.[0];
    if (!feature) return;

    new mapboxgl.Popup()
      .setLngLat(e.lngLat)
      .setHTML(
        `
          <strong>${feature.properties.name}</strong><br/>
          <em>${feature.properties.density} people per square mile</em>
        `
      )
      .addTo(map);
  });

  map.on("mouseenter", "polygon-fill", () => {
    map.getCanvas().style.cursor = "pointer";
  });
  map.on("mouseleave", "polygon-fill", () => {
    map.getCanvas().style.cursor = "";
  });
};

export default PolygonLayer;
