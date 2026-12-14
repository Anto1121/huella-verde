# Huella Verde

Proyecto educativo creado con React, Vite, Express y PostgreSQL. Su objetivo es presentar acciones cotidianas para promover hábitos sostenibles.

## Estructura del proyecto

- `src/`: interfaz React y estilos.
- `server/`: API construida con Express.
- `server/config/`: conexión a PostgreSQL.
- `server/controllers/`: lógica de consultas y validaciones.
- `server/routes/`: endpoints de la API.
- `database/`: script SQL para crear las tablas y cargar datos iniciales.

## Requisitos

- Node.js y npm.
- PostgreSQL y una herramienta para administrar la base de datos, por ejemplo pgAdmin.
- Visual Studio Code (recomendado).

La interfaz se abrirá normalmente en `http://localhost:5173` y la API en `http://localhost:3000/api`.

## Scripts disponibles

- `npm run dev`: inicia Vite.
- `npm run server`: inicia Express con Nodemon.
- `npm run dev:full`: inicia frontend y backend al mismo tiempo.
- `npm run build`: genera la versión de producción.
- `npm run lint`: revisa problemas de estilo de código.

## Endpoints

- `GET /api`: comprueba que la API esté activa.
- `GET /api/test-db`: comprueba la conexión con PostgreSQL.
- `GET /api/actividades`: obtiene todas las acciones sostenibles.
- `GET /api/actividades?tipo=Agua`: filtra por tipo.
- `GET /api/actividades?dificultad=Fácil`: filtra por dificultad.
- `GET /api/actividades?buscar=agua`: busca en título y descripción.
- `POST /api/mensajes`: guarda un comentario. Recibe `nombre`, `correo` y `comentario`.