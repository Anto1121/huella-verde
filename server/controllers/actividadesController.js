// Importamos el pool que ejecuta las consultas a PostgreSQL.
import pool from "../config/database.js";

// GET: devuelve actividades y permite aplicar filtros opcionales.
export const obtenerActividades = async (req, res) => {
  try {
    // req.query contiene los parámetros que vienen en la dirección URL.
    const { buscar, tipo, dificultad } = req.query;

    // La condición inicial facilita concatenar filtros solo cuando se necesitan.
    let sql = "SELECT * FROM actividades WHERE 1 = 1";
    // Aquí guardamos los valores que reemplazarán los marcadores $1, $2... de la consulta.
    const parametros = [];

    // Busca el texto en el título o en la descripción (ILIKE ignora mayúsculas/minúsculas en PostgreSQL).
    if (buscar) {
      parametros.push(`%${buscar}%`);
      const idxBuscar = parametros.length;
      sql += ` AND (titulo ILIKE $${idxBuscar} OR descripcion ILIKE $${idxBuscar})`;
    }

    // Filtra por tipo de acción si el usuario seleccionó uno.
    if (tipo) {
      parametros.push(tipo);
      sql += ` AND tipo = $${parametros.length}`;
    }

    // Filtra por dificultad si se recibió ese parámetro.
    if (dificultad) {
      parametros.push(dificultad);
      sql += ` AND dificultad = $${parametros.length}`;
    }

    // Ordenamos por id para entregar los registros de forma estable.
    sql += " ORDER BY id ASC";

    // Ejecutamos la consulta parametrizada en PostgreSQL.
    const resultado = await pool.query(sql, parametros);
    // Respondemos con el arreglo de actividades en formato JSON.
    res.json(resultado.rows);
  } catch (error) {
    // Registramos el error técnico y enviamos un mensaje general al cliente.
    console.error("Error al consultar actividades:", error);
    res.status(500).json({ mensaje: "Error al obtener las actividades" });
  }
};