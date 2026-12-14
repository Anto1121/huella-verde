// Importamos StrictMode para detectar prácticas que podrían causar errores.
import { StrictMode } from "react";
// createRoot permite montar la aplicación React en el HTML.
import { createRoot } from "react-dom/client";
// Importamos los estilos globales.
import "./index.css";
// Importamos el componente que contiene la página.
import App from "./App.jsx";

// Buscamos el contenedor root y renderizamos la aplicación dentro de él.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
