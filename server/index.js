// Express permite crear el servidor y definir endpoints HTTP.
import express from "express";
// CORS permite que el frontend de Vite consulte este backend.
import cors from "cors";
// dotenv lee las variables de configuración privadas.
import dotenv from "dotenv";
// Pool que permite comprobar la conexión a PostgreSQL.
import pool from "./config/database.js";
// Importamos los routers para separar las rutas por funcionalidad.
import actividadesRoutes from "./routes/actividadesRoutes.js";
import mensajesRoutes from "./routes/mensajesRoutes.js";

// Cargamos las variables del archivo .env.
dotenv.config();

// Creamos la aplicación Express.
const app = express();
// Utilizamos el puerto indicado o 3000 como valor predeterminado.
const PORT = process.env.PORT || 3000;

// Habilitamos solicitudes desde el frontend.
app.use(cors());
// Convertimos automáticamente los cuerpos JSON en objetos JavaScript.
app.use(express.json());

// Endpoint de bienvenida para comprobar que el servidor está activo.
app.get("/api", (req, res) => {
  res.json({ mensaje: "Bienvenido a Huella Verde", estado: "API activa" });
});

// Endpoint de diagnóstico: ejecuta una consulta pequeña a PostgreSQL.
app.get("/api/test-db", async (req, res) => {
  try {
    // SELECT 1 verifica que la base de datos responda.
    const resultado = await pool.query("SELECT 1 AS conectado");
    res.json({
      estado: "Conexión a PostgreSQL correcta",
      resultado: resultado.rows[0]?.conectado,
    });
  } catch (error) {
    // El detalle queda en la consola del servidor para facilitar la revisión.
    console.error("No se pudo conectar con PostgreSQL:", error);
    res.status(500).json({ estado: "No fue posible conectar con PostgreSQL" });
  }
});

// Todas las rutas de actividades comienzan con /api/actividades.
app.use("/api/actividades", actividadesRoutes);
// Todas las rutas de mensajes comienzan con /api/mensajes.
app.use("/api/mensajes", mensajesRoutes);

// Middleware final para responder cuando una dirección no existe.
app.use((req, res) => {
  res.status(404).json({ mensaje: "La ruta solicitada no existe" });
});

// Iniciamos el servidor y mostramos su dirección en la terminal.
app.listen(PORT, () => {
  console.log(`Huella Verde API disponible en http://localhost:${PORT}`);
});