import React, { useEffect, useRef, useState } from "react";

export default function PolygonSelector({
  center = { lat: 17.0732, lng: -96.7266 },
  backendUrl = "http://localhost:4000",
}) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const [features, setFeatures] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const drawnShapes = useRef([]);

  // Inicializar mapa
  useEffect(() => {
    if (!window.google) return;
    mapInstance.current = new window.google.maps.Map(mapRef.current, {
      zoom: 12,
      center,
    });
    loadFeatures();
  }, []);

  // Cargar features desde backend
  async function loadFeatures() {
    try {
      const res = await fetch(`${backendUrl}/api/features`);
      if (!res.ok) throw new Error("Error al cargar features");
      const data = await res.json();
      setFeatures(data);
    } catch (err) {
      console.error(err);
    }
  }

  // Dibujar polígono o multipolígono seleccionado
  const drawSelected = (feature) => {
    // Limpiar shapes previos
    drawnShapes.current.forEach((s) => s.setMap(null));
    drawnShapes.current = [];

    if (!feature || !feature.geometry) return;

    const geom = feature.geometry;

    const drawPolygon = (coords, fillOpacity = 0.2) => {
      const poly = new window.google.maps.Polygon({
        paths: coords,
        strokeColor: "#000",
        strokeWeight: 2,
        fillColor: "#FF0000",
        fillOpacity,
        clickable: false,
      });
      poly.setMap(mapInstance.current);
      drawnShapes.current.push(poly);
    };

    if (geom.type === "Polygon") {
      const coords = geom.coordinates[0].map((c) => ({ lat: c[1], lng: c[0] }));
      drawPolygon(coords, 0.2);
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach((polygon) => {
        polygon.forEach((ring) => {
          const coords = ring.map((c) => ({ lat: c[1], lng: c[0] }));
          drawPolygon(coords, 0.15);
        });
      });
    }

    // Ajustar zoom y centrar en feature
    const bounds = new window.google.maps.LatLngBounds();
    if (geom.type === "Polygon") {
      geom.coordinates[0].forEach((c) => bounds.extend({ lat: c[1], lng: c[0] }));
    } else if (geom.type === "MultiPolygon") {
      geom.coordinates.forEach((polygon) => {
        polygon.forEach((ring) => ring.forEach((c) => bounds.extend({ lat: c[1], lng: c[0] })));
      });
    }
    mapInstance.current.fitBounds(bounds);
  };

  const handleSelectFromList = (id) => {
    setSelectedId(id);
    const feature = features.find((f) => f.id === id);
    drawSelected(feature);
  };

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <div style={{ width: 650, height: 500, border: "1px solid #ccc" }}>
        <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
      </div>

      <div style={{ width: 260 }}>
        <h3>Polígonos guardados</h3>
        <button onClick={loadFeatures} style={{ width: "100%", marginBottom: 8 }}>
          Recargar
        </button>
        <ul>
          {features.map((f) => (
            <li
              key={f.id}
              onClick={() => handleSelectFromList(f.id)}
              style={{
                cursor: "pointer",
                marginBottom: 4,
                fontWeight: selectedId === f.id ? "bold" : "normal",
                color: selectedId === f.id ? "#FF0000" : "#000",
              }}
            >
              {f.name} ({f.kind})
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
