import React, { useState } from "react";
import MapContainer from "./components/MapContainer";
import FeatureCard from "./components/FeatureCard";
import "./App.css";

function App() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  return (
    <div className="app-container">
      <div className="map-section">
        <MapContainer onFeatureSelect={setSelectedFeature} />
      </div>
      <div className="sidebar">
        {selectedFeature ? (
          <FeatureCard feature={selectedFeature} />
        ) : (
          <p>No feature selected</p>
        )}
      </div>
    </div>
  );
}

export default App;
