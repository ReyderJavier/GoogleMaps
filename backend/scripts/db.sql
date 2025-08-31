-- backend/scripts/maps.sql
CREATE SCHEMA IF NOT EXISTS mapa;

CREATE TABLE IF NOT EXISTS mapa.features (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  kind TEXT NOT NULL,         -- 'Polygon' o 'MultiPolygon'
  properties JSONB DEFAULT '{}',
  geometry JSONB NOT NULL,    -- GeoJSON geometry (Polygon or MultiPolygon)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);
