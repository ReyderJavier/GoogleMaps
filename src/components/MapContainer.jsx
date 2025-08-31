// src/components/MapContainer.jsx
import React from "react";
import AddressSearch from "./AddressSearch";
import RoutePlanner from "./RoutePlanner";
import PolygonViewer from "./PolygonViewer";
import MultiPolygonViewer from "./MultiPolygonViewer";
import PolygonSelector from "./PolygonSelector";
import PolygonEditor from "./PolygonEditor";
import MultiPolygonEditor from "./MultiPolygonEditor";

export default function MapContainer({ selectedPoint, routeInfo, setRouteInfo }) {
  switch (selectedPoint) {
    case 1:
      return <AddressSearch />;
    case 2:
      return <RoutePlanner setRouteInfo={setRouteInfo} routeInfo={routeInfo} />;
    case 3:
      return (
        <div className="card">
          <h2>Datos de la Ruta Calculada</h2>
          {!routeInfo ? (
            <p>No hay datos de ruta disponibles. Calcula una ruta en el punto 2.</p>
          ) : (
            <>
              <p><strong>Origen:</strong> {routeInfo.startAddress}</p>
              <p><strong>Destino:</strong> {routeInfo.endAddress}</p>
              <p><strong>Distancia:</strong> {routeInfo.distance}</p>
              <p><strong>Duración estimada:</strong> {routeInfo.duration}</p>
            </>
          )}
        </div>
      );
    case 4:
      return <PolygonViewer />;
    case 5:
      return <MultiPolygonViewer />;
    case 6:
      return <PolygonSelector />;
    case 7:
      return <PolygonEditor />;
    case 8:
      return <MultiPolygonEditor />;
    default:
      return <div className="text-gray">Selecciona una opción válida</div>;
  }
}
