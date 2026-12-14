-- En PostgreSQL, la base de datos `huella_verde` se crea antes (desde pgAdmin)
-- y la consulta se ejecuta directamente conectada a ella.

-- Tabla con las acciones sostenibles que muestra el frontend.
CREATE TABLE IF NOT EXISTS actividades (
  id SERIAL PRIMARY KEY,                        -- Identificador único.
  titulo VARCHAR(120) NOT NULL,                 -- Nombre breve de la acción.
  descripcion TEXT NOT NULL,                    -- Explicación de la actividad.
  tipo VARCHAR(40) NOT NULL,                    -- Agua, Energía, Residuos o Consumo.
  dificultad VARCHAR(30) NOT NULL,              -- Nivel de dificultad.
  duracion VARCHAR(40) DEFAULT 'A tu ritmo',     -- Tiempo estimado o recomendación.
  icono VARCHAR(10) DEFAULT '🌿'                 -- Emoji que acompaña la tarjeta.
);

-- Tabla que almacena los mensajes enviados por visitantes.
CREATE TABLE IF NOT EXISTS mensajes (
  id SERIAL PRIMARY KEY,                        -- Identificador del mensaje.
  nombre VARCHAR(100) NOT NULL,                  -- Nombre de quien escribe.
  correo VARCHAR(150) NOT NULL,                 -- Correo de contacto.
  comentario TEXT NOT NULL,                     -- Idea o sugerencia recibida.
  fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Fecha automática del registro.
);

-- Datos iniciales para que la página tenga contenido desde el primer inicio.
INSERT INTO actividades (titulo, descripcion, tipo, dificultad, duracion, icono)
SELECT 'Separa tus residuos', 'Organiza papel, cartón, vidrio y envases para facilitar su reciclaje.', 'Residuos', 'Fácil', '10 minutos', '♻️'
WHERE NOT EXISTS (SELECT 1 FROM actividades WHERE titulo = 'Separa tus residuos');

INSERT INTO actividades (titulo, descripcion, tipo, dificultad, duracion, icono)
SELECT 'Repara antes de reemplazar', 'Revisa si puedes arreglar un objeto antes de comprar uno nuevo.', 'Consumo', 'Media', 'A tu ritmo', '🧵'
WHERE NOT EXISTS (SELECT 1 FROM actividades WHERE titulo = 'Repara antes de reemplazar');

INSERT INTO actividades (titulo, descripcion, tipo, dificultad, duracion, icono)
SELECT 'Aprovecha la luz natural', 'Abre cortinas y apaga las luces cuando no sean necesarias.', 'Energía', 'Fácil', 'Todo el día', '☀️'
WHERE NOT EXISTS (SELECT 1 FROM actividades WHERE titulo = 'Aprovecha la luz natural');

INSERT INTO actividades (titulo, descripcion, tipo, dificultad, duracion, icono)
SELECT 'Revisa las fugas de agua', 'Comprueba que las llaves y el estanque del baño no pierdan agua.', 'Agua', 'Desafiante', '15 minutos', '💧'
WHERE NOT EXISTS (SELECT 1 FROM actividades WHERE titulo = 'Revisa las fugas de agua');

INSERT INTO actividades (titulo, descripcion, tipo, dificultad, duracion, icono)
SELECT 'Lleva una botella reutilizable', 'Evita comprar botellas desechables llevando una botella propia.', 'Residuos', 'Fácil', 'Cada día', '🥤'
WHERE NOT EXISTS (SELECT 1 FROM actividades WHERE titulo = 'Lleva una botella reutilizable');