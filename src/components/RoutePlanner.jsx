import React, { useEffect, useRef, useState } from "react";

const API_KEY = "AIzaSyCqCEUe_0Hfn4-mJmf_s_oNxAB2D9ebgJw";

export default function RoutePlanner({ setRouteInfo, routeInfo }) {
  const mapRef = useRef(null);
  const originRef = useRef(null);
  const destinationRef = useRef(null);
  const [map, setMap] = useState(null);
  const [originPlace, setOriginPlace] = useState(null);
  const [destinationPlace, setDestinationPlace] = useState(null);
  const directionsRendererRef = useRef(null);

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

    directionsRendererRef.current = new window.google.maps.DirectionsRenderer({
      map: m,
      suppressMarkers: false,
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

    const autoOrigin = new window.google.maps.places.Autocomplete(originRef.current, options);
    autoOrigin.setFields(["geometry", "formatted_address", "name"]);
    autoOrigin.addListener("place_changed", () => {
      const place = autoOrigin.getPlace();
      if (!place.geometry) return;
      setOriginPlace(place);
    });

    const autoDest = new window.google.maps.places.Autocomplete(destinationRef.current, options);
    autoDest.setFields(["geometry", "formatted_address", "name"]);
    autoDest.addListener("place_changed", () => {
      const place = autoDest.getPlace();
      if (!place.geometry) return;
      setDestinationPlace(place);
    });
  };

  const handleBuscarRuta = () => {
    if (!originPlace || !destinationPlace) {
      alert("Selecciona origen y destino válidos");
      return;
    }

    const directionsService = new window.google.maps.DirectionsService();
    directionsService.route(
      {
        origin: originPlace.geometry.location,
        destination: destinationPlace.geometry.location,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === "OK") {
          directionsRendererRef.current.setDirections(result);

          const leg = result.routes[0].legs[0];
          setRouteInfo({
            distance: leg.distance.text,
            duration: leg.duration.text,
            startAddress: leg.start_address,
            endAddress: leg.end_address,
          });
        } else {
          alert("No se pudo trazar la ruta: " + status);
          setRouteInfo(null);
        }
      }
    );
  };

  return (
    <div>
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "8px" }}>
        <input
          ref={originRef}
          placeholder="Origen..."
          style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <input
          ref={destinationRef}
          placeholder="Destino..."
          style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
        />
        <button
          onClick={handleBuscarRuta}
          style={{
            padding: "10px 16px",
            borderRadius: "6px",
            backgroundColor: "#1f6feb",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Buscar Ruta
        </button>
      </div>

      <div ref={mapRef} style={{ height: "500px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }} />

      {routeInfo && (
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
          <h3>Datos de la ruta</h3>
          <p><strong>Origen:</strong> {routeInfo.startAddress}</p>
          <p><strong>Destino:</strong> {routeInfo.endAddress}</p>
          <p><strong>Distancia:</strong> {routeInfo.distance}</p>
          <p><strong>Duración:</strong> {routeInfo.duration}</p>
        </div>
      )}
    </div>
  );
}
