// Express Router permite mantener las rutas separadas del archivo principal.
import express from "express";
// Importamos la función que contiene la lógica de consulta.
import { obtenerActividades } from "../controllers/actividadesController.js";

// Creamos el router de actividades.
const router = express.Router();

// GET /api/actividades ejecuta la consulta y devuelve los registros.
router.get("/", obtenerActividades);

// Exportamos el router para conectarlo en server/index.js.
export default router;
