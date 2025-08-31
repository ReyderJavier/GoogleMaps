// src/components/PolygonEditor.jsx
import React, { useEffect, useRef, useState } from "react";
import { GoogleMap, useLoadScript, Polygon } from "@react-google-maps/api";

const API_KEY = "AIzaSyCqCEUe_0Hfn4-mJmf_s_oNxAB2D9ebgJw";

const mapContainerStyle = {
  width: "100%",
  height: "600px",
};

const center = { lat: 17.0732, lng: -96.7266 };

export default function PolygonEditor() {
  const { isLoaded, loadError } = useLoadScript({ googleMapsApiKey: API_KEY });
  const mapRef = useRef();
  const [polygonPaths, setPolygonPaths] = useState([]);
  const [drawing, setDrawing] = useState(false);

  const handleMapClick = (e) => {
    if (drawing) {
      setPolygonPaths((prev) => [...prev, { lat: e.latLng.lat(), lng: e.latLng.lng() }]);
    }
  };

  const handleStartDrawing = () => {
    setPolygonPaths([]);
    setDrawing(true);
  };

  const handleFinishDrawing = async () => {
    setDrawing(false);

    if (polygonPaths.length < 3) {
      alert("Un polígono necesita al menos 3 puntos.");
      return;
    }

    const geoJSON = {
      type: "Polygon",
      coordinates: [
        polygonPaths.map((p) => [p.lng, p.lat]),
      ],
    };

    try {
      const res = await fetch("http://localhost:4000/api/features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Nuevo Polígono",
          kind: "Polygon",
          geometry: geoJSON,
        }),
      });
      const data = await res.json();
      alert("Polígono guardado con ID: " + data.id);
    } catch (err) {
      console.error(err);
      alert("Error al guardar polígono.");
    }
  };

  if (loadError) return <p>Error al cargar Google Maps</p>;
  if (!isLoaded) return <p>Cargando mapa...</p>;

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <button onClick={handleStartDrawing}>Iniciar dibujo</button>
        <button onClick={handleFinishDrawing}>Terminar y guardar</button>
      </div>

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={16}
        onClick={handleMapClick}
        onLoad={(map) => (mapRef.current = map)}
      >
        {polygonPaths.length > 0 && (
          <Polygon
            paths={polygonPaths}
            options={{
              fillColor: "#FF0000",
              fillOpacity: 0.4,
              strokeColor: "#FF0000",
              strokeOpacity: 1,
              strokeWeight: 2,
              clickable: false,
              editable: false,
              zIndex: 1,
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}
