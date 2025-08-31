// src/App.jsx
import React, { useState } from "react";
import MapContainer from "./components/MapContainer";
import "./styles.css";

export default function App() {
  const [selectedPoint, setSelectedPoint] = useState(1);
  const [routeInfo, setRouteInfo] = useState(null);

  const buttons = [
    { id: 1, label: "1️⃣📍 Dirección → Ubicación" },
    { id: 2, label: "2️⃣ 🛣️ Ruta (2 ubicaciones)" },
    { id: 3, label: "3️⃣ 📊 Datos de ruta" },
    { id: 4, label: "4️⃣ ⬜ Polígono simple" },
    { id: 5, label: "5️⃣ 🟦 Multi-polígono" },
    { id: 6, label: "6️⃣ 🔎 Selección de polígonos" },
    { id: 7, label: "7️⃣ ✏️ Editor polígono" },
    { id: 8, label: "8️⃣ 📝 Editor multi-polígono" },
  ];

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <h1 className="logo">Google Maps Demo</h1>
        <p className="subtitle">Selecciona una funcionalidad</p>

        <nav className="menu">
          {buttons.map((btn) => (
            <button
              key={btn.id}
              onClick={() => setSelectedPoint(btn.id)}
              className={`menu-btn ${selectedPoint === btn.id ? "active" : ""}`}
            >
              {btn.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Contenido */}
      <main className="main">
        <div className="card">
          <MapContainer
            selectedPoint={selectedPoint}
            routeInfo={routeInfo}
            setRouteInfo={setRouteInfo}
          />
        </div>
      </main>
    </div>
  );
}
