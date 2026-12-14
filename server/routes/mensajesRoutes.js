// Importamos Express para crear un grupo de rutas.
import express from "express";
// Importamos el controlador que procesa el formulario.
import { crearMensaje } from "../controllers/mensajesController.js";

// Creamos el router encargado de los mensajes.
const router = express.Router();

// POST /api/mensajes recibe un nuevo comentario.
router.post("/", crearMensaje);

// Exportamos las rutas para utilizarlas en el servidor.
export default router;
