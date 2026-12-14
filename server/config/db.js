// Archivo de compatibilidad para proyectos que requieran importar la conexión.
// La configuración principal se mantiene en database.js para evitar duplicaciones.
import pool from "./database.js";

// Exportamos el mismo pool de conexiones.
export default pool;
