import React, { useEffect, useRef, useState } from "react";

const API_KEY = "AIzaSyCqCEUe_0Hfn4-mJmf_s_oNxAB2D9ebgJw";

export default function AddressLocator() {
  const mapRef = useRef(null);
  const inputRef = useRef(null);
  const [map, setMap] = useState(null);
  const markerRef = useRef(null);
  const [placeInfo, setPlaceInfo] = useState(null);

  useEffect(() => {
    if (window.google && !map) {
      initMap();
      return;
    }

    if (!document.getElementById("gmaps-script")) {
      const script = document.createElement("script");
      script.id = "gmaps-script";
      script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initMap;
      document.head.appendChild(script);
    }
  }, [map]);

  const initMap = () => {
    const m = new window.google.maps.Map(mapRef.current, {
      center: { lat: 16.345, lng: -96.615 }, // Miahuatlán aprox
      zoom: 14,
    });
    setMap(m);

    markerRef.current = new window.google.maps.Marker({
      map: m,
    });

    const bounds = new window.google.maps.LatLngBounds(
      new window.google.maps.LatLng(16.33, -96.64), // SW
      new window.google.maps.LatLng(16.36, -96.61)  // NE
    );

    const options = {
      types: ["establishment"], // negocios, escuelas, etc
      componentRestrictions: { country: "mx" },
      bounds: bounds,
    };

    const autocomplete = new window.google.maps.places.Autocomplete(inputRef.current, options);
    autocomplete.setFields(["geometry", "formatted_address", "name"]);
    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry) return;
      setPlaceInfo(place);
    });
  };

  const handleBuscar = () => {
    if (!placeInfo || !placeInfo.geometry) {
      alert("Selecciona una dirección válida");
      return;
    }

    const location = placeInfo.geometry.location;
    map.setCenter(location);
    map.setZoom(17);

    markerRef.current.setPosition(location);

    setPlaceInfo(placeInfo);
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
        <input
          ref={inputRef}
          placeholder="Escribe la dirección o negocio..."
          style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <button
          onClick={handleBuscar}
          style={{
            padding: "10px 16px",
            borderRadius: "6px",
            backgroundColor: "#1f6feb",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Buscar
        </button>
      </div>

      <div ref={mapRef} style={{ height: "500px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }} />

      {placeInfo && (
        <div
          style={{
            background: "white",
            padding: "12px",
            borderRadius: "6px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            marginTop: "12px",
            maxWidth: "400px",
          }}
        >
          <h3>Información del lugar</h3>
          <p><strong>Nombre:</strong> {placeInfo.name || "N/A"}</p>
          <p><strong>Dirección:</strong> {placeInfo.formatted_address}</p>
        </div>
      )}
    </div>
  );
}
