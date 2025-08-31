import React, { useEffect, useRef, useState } from "react";

const API_KEY = "AIzaSyCqCEUe_0Hfn4-mJmf_s_oNxAB2D9ebgJw";

export default function MultiPolygonViewer() {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const polygonsRef = useRef([]);

  useEffect(() => {
    if (window.google && !map) {
      initMap();
      return;
    }

    if (!document.getElementById("gmaps-script")) {
      const script = document.createElement("script");
      script.id = "gmaps-script";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }
  }, []);

  const initMap = () => {
    const m = new window.google.maps.Map(mapRef.current, {
      center: { lat: 17.05, lng: -96.75 },
      zoom: 11,
    });

    setMap(m);
    polygonsRef.current = [];

    // ----------------- Oaxaca -----------------
    const oaxacaPolygons = [
      [
        // Zona Centro Histórico (cuadrado)
        { lat: 17.06, lng: -96.73 },
        { lat: 17.063, lng: -96.725 },
        { lat: 17.059, lng: -96.722 },
        { lat: 17.056, lng: -96.727 },
      ],
      [
        // Colonia Reforma (rectángulo al noreste)
        { lat: 17.07, lng: -96.74 },
        { lat: 17.073, lng: -96.735 },
        { lat: 17.068, lng: -96.73 },
        { lat: 17.065, lng: -96.735 },
      ],
      [
        // San Felipe del Agua (triángulo al este)
        { lat: 17.075, lng: -96.715 },
        { lat: 17.078, lng: -96.71 },
        { lat: 17.072, lng: -96.708 },
      ],
      [
        // Colonia Industrial (trapecio al suroeste)
        { lat: 17.055, lng: -96.735 },
        { lat: 17.058, lng: -96.732 },
        { lat: 17.054, lng: -96.728 },
        { lat: 17.051, lng: -96.731 },
      ],
    ];

    // ----------------- Ejutla -----------------
    const ejutlaPolygons = [
      [
        // Centro (rectángulo)
        { lat: 16.56, lng: -96.745 },
        { lat: 16.565, lng: -96.745 },
        { lat: 16.565, lng: -96.74 },
        { lat: 16.56, lng: -96.74 },
      ],
      [
        // Barrio Guadalupe (triángulo separado al norte)
        { lat: 16.572, lng: -96.75 },
        { lat: 16.576, lng: -96.743 },
        { lat: 16.57, lng: -96.742 },
      ],
      [
        // Barrio San Sebastián (pentágono al este)
        { lat: 16.558, lng: -96.73 },
        { lat: 16.563, lng: -96.715 },
        { lat: 16.56, lng: -96.71 },
        { lat: 16.555, lng: -96.715 },
        { lat: 16.553, lng: -96.722 },
      ],
      [
        // Barrio La Joya (trapecio al sur, separado)
        { lat: 16.55, lng: -96.74 },
        { lat: 16.554, lng: -96.735 },
        { lat: 16.553, lng: -96.73 },
        { lat: 16.549, lng: -96.72 },
      ],
    ];

    // ----------------- Miahuatlán -----------------
    const miahuatlanPolygons = [
      [
        // Zona Centro (pentágono, al sudoeste)
        { lat: 16.34, lng: -96.62 },
        { lat: 16.345, lng: -96.615 },
        { lat: 16.342, lng: -96.61 },
        { lat: 16.337, lng: -96.612 },
        { lat: 16.335, lng: -96.618 },
      ],
      [
        // Barrio Santa Cruz (pentágono, más al norte)
        { lat: 16.35, lng: -96.63 },
        { lat: 16.355, lng: -96.625 },
        { lat: 16.357, lng: -96.62 },
        { lat: 16.352, lng: -96.615 },
        { lat: 16.347, lng: -96.62 },
      ],
      [
        // Barrio San José (triángulo, al noreste)
        { lat: 16.36, lng: -96.635 },
        { lat: 16.363, lng: -96.63 },
        { lat: 16.357, lng: -96.625 },
      ],
      [
        // Barrio El Rosario (polígono irregular, al este)
        { lat: 16.37, lng: -96.62 },
        { lat: 16.375, lng: -96.615 },
        { lat: 16.373, lng: -96.61 },
        { lat: 16.367, lng: -96.608 },
        { lat: 16.365, lng: -96.615 },
      ],
    ];

    // ----------------- Función para crear polígonos -----------------
    const createPolygons = (coordsArray, color) =>
      coordsArray.map((coords) => {
        const polygon = new window.google.maps.Polygon({
          paths: coords,
          strokeColor: color,
          strokeOpacity: 0.9,
          strokeWeight: 2,
          fillColor: color,
          fillOpacity: 0.35,
        });
        polygon.setMap(m);
        return polygon;
      });

    const oaxacaPolyObjs = createPolygons(oaxacaPolygons, "#3b82f6"); // Azul
    const miahuatlanPolyObjs = createPolygons(miahuatlanPolygons, "#10b981"); // Verde
    const ejutlaPolyObjs = createPolygons(ejutlaPolygons, "#f59e0b"); // Naranja

    polygonsRef.current = [
      ...oaxacaPolyObjs,
      ...miahuatlanPolyObjs,
      ...ejutlaPolyObjs,
    ];

    // Ajustar bounds para ver todo
    const bounds = new window.google.maps.LatLngBounds();
    [...oaxacaPolygons, ...miahuatlanPolygons, ...ejutlaPolygons].forEach(
      (polygonCoords) => {
        polygonCoords.forEach((coord) => bounds.extend(coord));
      }
    );
    m.fitBounds(bounds);
  };

  return (
    <div
      ref={mapRef}
      style={{
        height: "500px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        marginTop: "20px",
      }}
    />
  );
}
