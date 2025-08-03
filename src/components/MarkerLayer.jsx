import mapboxgl from "mapbox-gl";

const MarkerLayer = (map, geoJson) => {
  geoJson.features
    .filter((f) => f.geometry.type === "Point")
    .forEach((feature) => {
      const [lng, lat] = feature.geometry.coordinates;

      const el = document.createElement("div");
      el.className = "custom-marker";

      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(`
          <strong>${feature.properties.name}</strong><br/>
          ${feature.properties.description || ""}
        `);

      new mapboxgl.Marker(el).setLngLat([lng, lat]).setPopup(popup).addTo(map);
    });
};

export default MarkerLayer;
