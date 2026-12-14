// useEffect ejecuta una tarea cuando se monta el componente o cambian filtros.
// useState permite guardar información que cambia durante el uso de la página.
import { useEffect, useState } from "react";
// Importamos los estilos específicos de la página.
import "./App.css";

// Dirección base del backend Express.
const API_URL = "http://localhost:3000/api";

// Componente principal de la plataforma Huella Verde.
function App() {
  // Lista de actividades sostenibles obtenidas desde la API.
  const [actividades, setActividades] = useState([]);
  // Estado que indica si los datos todavía se están cargando.
  const [cargando, setCargando] = useState(true);
  // Mensaje que se muestra cuando ocurre un problema al consultar la API.
  const [error, setError] = useState("");
  // Texto que escribe el usuario para buscar actividades.
  const [busqueda, setBusqueda] = useState("");
  // Filtro seleccionado para el tipo de actividad.
  const [tipo, setTipo] = useState("");
  // Filtro seleccionado para la dificultad.
  const [dificultad, setDificultad] = useState("");

  // Datos que escribe la persona en el formulario de contacto.
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [comentario, setComentario] = useState("");
  // Estado para bloquear el botón mientras se envía el formulario.
  const [enviando, setEnviando] = useState(false);
  // Respuesta que entrega el servidor después de enviar el formulario.
  const [respuesta, setRespuesta] = useState("");

  // Consultamos las actividades cada vez que cambia alguno de los filtros.
  useEffect(() => {
    // Función asíncrona para realizar la petición HTTP.
    const cargarActividades = async () => {
      try {
        // Activamos la pantalla de carga y limpiamos errores anteriores.
        setCargando(true);
        setError("");

        // URLSearchParams convierte los filtros en parámetros de una URL.
        const parametros = new URLSearchParams();
        if (busqueda) parametros.append("buscar", busqueda);
        if (tipo) parametros.append("tipo", tipo);
        if (dificultad) parametros.append("dificultad", dificultad);

        // fetch envía una petición GET al backend.
        const response = await fetch(`${API_URL}/actividades?${parametros.toString()}`);

        // Si el servidor responde con un estado no exitoso, mostramos un error.
        if (!response.ok) throw new Error("No se pudieron cargar las actividades.");

        // Transformamos el JSON recibido en un arreglo de JavaScript.
        const datos = await response.json();
        // Guardamos los resultados para que React actualice las tarjetas.
        setActividades(datos);
      } catch (err) {
        // Dejamos información técnica en consola para facilitar la depuración.
        console.error("Error al cargar actividades:", err);
        // Mensaje sencillo para la persona que visita la página.
        setError("No fue posible conectar con el servidor. Revisa que la API esté iniciada.");
      } finally {
        // Ocultamos la pantalla de carga tanto si hubo éxito como si hubo error.
        setCargando(false);
      }
    };

    // Ejecutamos la consulta.
    cargarActividades();
  }, [busqueda, tipo, dificultad]);

  // Función que procesa el envío del formulario de contacto.
  const enviarComentario = async (evento) => {
    // Evitamos que el navegador recargue la página al enviar el formulario.
    evento.preventDefault();

    try {
      // Indicamos que el envío está en curso y borramos mensajes anteriores.
      setEnviando(true);
      setRespuesta("");

      // Enviamos los datos al endpoint mediante el método POST.
      const response = await fetch(`${API_URL}/mensajes`, {
        method: "POST",
        // Indicamos que el cuerpo de la petición contiene JSON.
        headers: { "Content-Type": "application/json" },
        // Convertimos los datos del formulario a texto JSON.
        body: JSON.stringify({ nombre, correo, comentario }),
      });

      // Leemos la respuesta JSON que devuelve Express.
      const datos = await response.json();
      // Si el backend informa un error, lo mostramos en el bloque catch.
      if (!response.ok) throw new Error(datos.mensaje || "No se pudo enviar el mensaje.");

      // Mostramos la confirmación recibida desde el servidor.
      setRespuesta(datos.mensaje);
      // Vaciamos los campos después de un envío correcto.
      setNombre("");
      setCorreo("");
      setComentario("");
    } catch (err) {
      // Registramos el problema y mostramos una explicación en pantalla.
      console.error("Error al enviar el mensaje:", err);
      setRespuesta(err.message);
    } finally {
      // Reactiva el botón cuando termina la petición.
      setEnviando(false);
    }
  };

  // JSX: estructura visual que React transforma en elementos HTML.
  return (
    <>
      {/* Barra superior con el nombre del sitio y enlaces internos. */}
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#inicio"><span className="brand-mark">H</span> Huella<span>Verde</span></a>
          <nav aria-label="Navegación principal">
            <a href="#inicio">Inicio</a>
            <a href="#acciones">Acciones</a>
            <a href="#consejos">Consejos</a>
            <a href="#contacto">Contacto</a>
          </nav>
          <a className="button button-small" href="#acciones">Comenzar</a>
        </div>
      </header>

      <main>
        {/* Portada que explica el propósito del proyecto. */}
        <section className="hero" id="inicio">
          <div className="container hero-layout">
            <div className="hero-copy">
              <span className="eyebrow">PEQUEÑOS CAMBIOS · GRAN IMPACTO</span>
              <h1>Un planeta mejor empieza con <em>tus acciones.</em></h1>
              <p>Encuentra ideas prácticas para vivir de manera más consciente, reducir residuos y cuidar nuestro entorno.</p>
              <div className="hero-actions">
                <a className="button" href="#acciones">Descubrir acciones</a>
                <a className="text-link" href="#consejos">Conocer más →</a>
              </div>
              <div className="hero-note"><span>🌱</span> Cada hábito sostenible cuenta.</div>
            </div>
            <div className="hero-art" aria-label="Ilustración decorativa de una planta">
              <div className="sun"></div><div className="leaf leaf-one"></div><div className="leaf leaf-two"></div>
              <div className="plant-stem"></div><div className="pot"></div>
              <span className="art-caption">CRECER JUNTOS</span>
            </div>
          </div>
        </section>

        {/* Sección que consulta y muestra las actividades almacenadas en MySQL. */}
        <section className="section" id="acciones">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">IDEAS PARA TU DÍA A DÍA</span>
              <h2>Acciones que hacen la diferencia</h2>
              <p>Filtra las propuestas y elige una que puedas comenzar hoy.</p>
            </div>

            {/* Controles conectados a estados para filtrar los resultados. */}
            <div className="filters">
              <input aria-label="Buscar acción" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Buscar una acción..." />
              <select aria-label="Filtrar por tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
                <option value="">Todos los tipos</option>
                <option value="Residuos">Residuos</option>
                <option value="Agua">Agua</option>
                <option value="Energía">Energía</option>
                <option value="Consumo">Consumo</option>
              </select>
              <select aria-label="Filtrar por dificultad" value={dificultad} onChange={(e) => setDificultad(e.target.value)}>
                <option value="">Todas las dificultades</option>
                <option value="Fácil">Fácil</option>
                <option value="Media">Media</option>
                <option value="Desafiante">Desafiante</option>
              </select>
            </div>

            {/* Mensajes condicionales para los distintos estados de la consulta. */}
            {cargando && <p className="status">Cargando acciones...</p>}
            {error && <p className="status error">{error}</p>}
            {!cargando && !error && actividades.length === 0 && <p className="status">No hay acciones que coincidan con tu búsqueda.</p>}

            {/* map crea una tarjeta por cada registro recibido desde la API. */}
            <div className="activity-grid">
              {actividades.map((actividad) => (
                <article className="activity-card" key={actividad.id}>
                  <div className="card-meta"><span>{actividad.tipo}</span><small>{actividad.dificultad}</small></div>
                  <div className="card-symbol">{actividad.icono || "🌿"}</div>
                  <h3>{actividad.titulo}</h3>
                  <p>{actividad.descripcion}</p>
                  <div className="card-duration">⏱ {actividad.duracion || "A tu ritmo"}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Consejos estáticos para complementar los registros de la base de datos. */}
        <section className="section tips-section" id="consejos">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">TRES HÁBITOS SENCILLOS</span>
              <h2>Empieza por lo cotidiano</h2>
            </div>
            <div className="tips-grid">
              <article className="tip"><span>💧</span><h3>Cuida el agua</h3><p>Cierra la llave mientras te cepillas y prefiere duchas más breves.</p></article>
              <article className="tip"><span>♻️</span><h3>Reutiliza</h3><p>Antes de desechar un objeto, piensa si puede tener un segundo uso.</p></article>
              <article className="tip"><span>🚲</span><h3>Muévete mejor</h3><p>Cuando sea posible, camina, usa bicicleta o comparte el transporte.</p></article>
            </div>
          </div>
        </section>

        {/* Formulario que envía comentarios al backend. */}
        <section className="section contact-section" id="contacto">
          <div className="container contact-layout">
            <div>
              <span className="eyebrow">TU OPINIÓN NOS AYUDA</span>
              <h2>Comparte una idea sostenible</h2>
              <p>¿Tienes una sugerencia o conoces una acción que deberíamos agregar? Cuéntanos.</p>
              <div className="contact-stamp">🌎 <span>El cambio<br />también es colectivo.</span></div>
            </div>
            <form className="contact-form" onSubmit={enviarComentario}>
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Tu nombre" required />
              <label htmlFor="correo">Correo electrónico</label>
              <input id="correo" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="nombre@correo.cl" required />
              <label htmlFor="comentario">Tu idea o comentario</label>
              <textarea id="comentario" rows="4" value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Escribe aquí tu mensaje..." required />
              <button className="button" type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Enviar mensaje"}</button>
              {respuesta && <p className="form-response" role="status">{respuesta}</p>}
            </form>
          </div>
        </section>
      </main>

      {/* Pie de página con enlaces y descripción del proyecto. */}
      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#inicio"><span className="brand-mark">H</span> Huella<span>Verde</span></a>
          <p>Ideas simples para un futuro más sostenible.</p>
          <small>© 2026 Huella Verde · Proyecto educativo</small>
        </div>
      </footer>
    </>
  );
}

// Exportamos el componente para que main.jsx pueda utilizarlo.
export default App;
