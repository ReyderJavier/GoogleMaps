// src/components/MultiPolygonEditor.jsx
import React, { useEffect, useRef, useState } from "react";
import { GoogleMap, useLoadScript, Polygon } from "@react-google-maps/api";

const API_KEY = "AIzaSyCqCEUe_0Hfn4-mJmf_s_oNxAB2D9ebgJw";

const mapContainerStyle = { width: "100%", height: "600px" };
const center = { lat: 17.0732, lng: -96.7266 };

export default function MultiPolygonEditor() {
  const { isLoaded, loadError } = useLoadScript({ googleMapsApiKey: API_KEY });
  const mapRef = useRef();

  const [multiPaths, setMultiPaths] = useState([]); // Array de polígonos
  const [currentPath, setCurrentPath] = useState([]);
  const [drawing, setDrawing] = useState(false);

  const handleMapClick = (e) => {
    if (drawing) {
      setCurrentPath((prev) => [...prev, { lat: e.latLng.lat(), lng: e.latLng.lng() }]);
    }
  };

  const handleStartPolygon = () => {
    setCurrentPath([]);
    setDrawing(true);
  };

  const handleFinishPolygon = () => {
    if (currentPath.length < 3) {
      alert("Un polígono necesita al menos 3 puntos.");
      return;
    }
    setMultiPaths((prev) => [...prev, currentPath]);
    setCurrentPath([]);
    setDrawing(false);
  };

  const handleSaveMultiPolygon = async () => {
    if (multiPaths.length === 0) {
      alert("No hay polígonos para guardar.");
      return;
    }

    const geoJSON = {
      type: "MultiPolygon",
      coordinates: multiPaths.map((path) => path.map((p) => [p.lng, p.lat])),
    };

    try {
      const res = await fetch("http://localhost:4000/api/features", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Nuevo MultiPolígono",
          kind: "MultiPolygon",
          geometry: geoJSON,
        }),
      });
      const data = await res.json();
      alert("MultiPolígono guardado con ID: " + data.id);
      setMultiPaths([]);
    } catch (err) {
      console.error(err);
      alert("Error al guardar MultiPolígono.");
    }
  };

  if (loadError) return <p>Error al cargar Google Maps</p>;
  if (!isLoaded) return <p>Cargando mapa...</p>;

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        <button onClick={handleStartPolygon}>Iniciar polígono</button>
        <button onClick={handleFinishPolygon}>Terminar polígono</button>
        <button onClick={handleSaveMultiPolygon}>Guardar MultiPolígono</button>
      </div>

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={16}
        onClick={handleMapClick}
        onLoad={(map) => (mapRef.current = map)}
      >
        {multiPaths.map((path, i) => (
          <Polygon
            key={i}
            paths={path}
            options={{
              fillColor: "#0000FF",
              fillOpacity: 0.4,
              strokeColor: "#0000FF",
              strokeOpacity: 1,
              strokeWeight: 2,
            }}
          />
        ))}

        {currentPath.length > 0 && (
          <Polygon
            paths={currentPath}
            options={{
              fillColor: "#00FF00",
              fillOpacity: 0.3,
              strokeColor: "#00FF00",
              strokeOpacity: 1,
              strokeWeight: 2,
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
}
