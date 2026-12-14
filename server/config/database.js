import pkg from "pg";
// Variables definidas en el archivo .env.
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

// Creación  de un conjunto reutilizable de conexiones a PostgreSQL.
const pool = new Pool({
  host: process.env.DB_HOST,                 // Servidor donde está PostgreSQL.
  user: process.env.DB_USER,                 // Usuario de la base de datos.
  password: process.env.DB_PASSWORD,         // Contraseña del usuario.
  database: process.env.DB_NAME,             // Base de datos que utilizará el proyecto.
  port: Number(process.env.DB_PORT) || 5432, // Puerto habitual de PostgreSQL.
  max: 10,                                   // Máximo de conexiones simultáneas.
});

// Exportar el pool para compartirlo con los controladores.
export default pool;