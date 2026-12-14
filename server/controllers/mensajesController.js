// Conexión compartida con la base de datos.
import pool from "../config/database.js";

// POST: valida y almacena una sugerencia enviada desde el formulario.
export const crearMensaje = async (req, res) => {
  try {
    // Extraemos los campos enviados en el cuerpo JSON de la petición.
    const { nombre, correo, comentario } = req.body;

    // Comprobamos que ningún campo obligatorio esté vacío.
    if (!nombre?.trim() || !correo?.trim() || !comentario?.trim()) {
      return res.status(400).json({ mensaje: "Todos los campos son obligatorios" });
    }

    // Expresión regular sencilla para revisar la estructura del correo.
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!correoValido.test(correo.trim())) {
      return res.status(400).json({ mensaje: "Ingresa un correo electrónico válido" });
    }

    // En PostgreSQL usamos $1, $2, $3 y RETURNING id en lugar de insertId de MySQL.
    const sql =
      "INSERT INTO mensajes (nombre, correo, comentario) VALUES ($1, $2, $3) RETURNING id";
    const resultado = await pool.query(sql, [
      nombre.trim(),
      correo.trim(),
      comentario.trim(),
    ]);

    // HTTP 201 indica que el nuevo mensaje quedó creado.
    res.status(201).json({
      mensaje: "¡Gracias! Tu idea fue recibida correctamente.",
      id: resultado.rows[0]?.id,
    });
  } catch (error) {
    // Guardamos el detalle en la terminal sin exponerlo al visitante.
    console.error("Error al guardar el mensaje:", error);
    res.status(500).json({ mensaje: "No fue posible guardar el mensaje" });
  }
};