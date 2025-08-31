import React, { useEffect, useRef, useState } from "react";

const API_KEY = "AIzaSyCqCEUe_0Hfn4-mJmf_s_oNxAB2D9ebgJw";

export default function PolygonViewer() {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const polygonRef = useRef(null);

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
      center: { lat: 17.0732, lng: -96.7266 }, // Centro de Oaxaca, México
      zoom: 14,
    });
    setMap(m);

    // Coordenadas del polígono (ejemplo: una zona arbitraria en Oaxaca)
    const polygonCoords = [
      { lat: 17.075, lng: -96.728 },
      { lat: 17.076, lng: -96.725 },
      { lat: 17.072, lng: -96.723 },
      { lat: 17.070, lng: -96.726 },
      { lat: 17.071, lng: -96.729 },
    ];

    polygonRef.current = new window.google.maps.Polygon({
      paths: polygonCoords,
      strokeColor: "#FF0000",
      strokeOpacity: 0.8,
      strokeWeight: 2,
      fillColor: "#FF0000",
      fillOpacity: 0.35,
    });

    polygonRef.current.setMap(m);
  };

  return (
    <div
      ref={mapRef}
      style={{
        height: "500px",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    />
  );
}
