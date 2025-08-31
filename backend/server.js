// backend/server.js
import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexión a PostgreSQL
const pool = new Pool({
  host: process.env.PGHOST,
  port: process.env.PGPORT,
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
});

// ✅ Ruta para guardar un polígono o multipolígono
app.post("/api/features", async (req, res) => {
  try {
    const { name, kind, geometry, properties = {} } = req.body;

    if (!name || !kind || !geometry) {
      return res.status(400).json({ error: "Faltan campos obligatorios" });
    }

    const result = await pool.query(
      `INSERT INTO mapa.features (name, kind, geometry, properties) 
       VALUES ($1, $2, $3::jsonb, $4::jsonb) 
       RETURNING *`,
      [name, kind, JSON.stringify(geometry), JSON.stringify(properties)]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error al guardar feature:", err);
    res.status(500).json({ error: "Error interno" });
  }
});

// ✅ Ruta para listar
app.get("/api/features", async (req, res) => {
  try {
    const result = await pool.query(`SELECT * FROM mapa.features`);
    res.json(result.rows);
  } catch (err) {
    console.error("Error al obtener features:", err);
    res.status(500).json({ error: "Error interno" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
