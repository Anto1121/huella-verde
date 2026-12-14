import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api";
const FORM_INICIAL = { nombre: "", correo: "", comentario: "" };

function App() {
  const [actividades, setActividades] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [tipo, setTipo] = useState("");
  const [dificultad, setDificultad] = useState("");

  const [form, setForm] = useState(FORM_INICIAL);
  const [enviando, setEnviando] = useState(false);
  const [respuesta, setRespuesta] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setCargando(true);
        setError("");
        const params = new URLSearchParams({
          ...(busqueda && { buscar: busqueda }),
          ...(tipo && { tipo }),
          ...(dificultad && { dificultad }),
        });
        const res = await fetch(`${API_URL}/actividades?${params}`);
        if (!res.ok) throw new Error("No se pudieron cargar las actividades.");
        setActividades(await res.json());
      } catch (err) {
        console.error("Error al cargar actividades:", err);
        setError("No fue posible conectar con el servidor. Revisa que la API esté iniciada.");
      } finally {
        setCargando(false);
      }
    })();
  }, [busqueda, tipo, dificultad]);

  const actualizarCampo = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const enviarComentario = async (e) => {
    e.preventDefault();
    try {
      setEnviando(true);
      setRespuesta("");
      const res = await fetch(`${API_URL}/mensajes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const datos = await res.json();
      if (!res.ok) throw new Error(datos.mensaje || "No se pudo enviar el mensaje.");
      setRespuesta(datos.mensaje);
      setForm(FORM_INICIAL);
    } catch (err) {
      console.error("Error al enviar el mensaje:", err);
      setRespuesta(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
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

        <section className="section" id="acciones">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">IDEAS PARA TU DÍA A DÍA</span>
              <h2>Acciones que hacen la diferencia</h2>
              <p>Filtra las propuestas y elige una que puedas comenzar hoy.</p>
            </div>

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

            {cargando && <p className="status">Cargando acciones...</p>}
            {error && <p className="status error">{error}</p>}
            {!cargando && !error && actividades.length === 0 && <p className="status">No hay acciones que coincidan con tu búsqueda.</p>}

            <div className="activity-grid">
              {actividades.map((a) => (
                <article className="activity-card" key={a.id}>
                  <div className="card-meta"><span>{a.tipo}</span><small>{a.dificultad}</small></div>
                  <div className="card-symbol">{a.icono || "🌿"}</div>
                  <h3>{a.titulo}</h3>
                  <p>{a.descripcion}</p>
                  <div className="card-duration">⏱ {a.duracion || "A tu ritmo"}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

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
              <input id="nombre" name="nombre" value={form.nombre} onChange={actualizarCampo} placeholder="Tu nombre" required />
              <label htmlFor="correo">Correo electrónico</label>
              <input id="correo" name="correo" type="email" value={form.correo} onChange={actualizarCampo} placeholder="nombre@correo.cl" required />
              <label htmlFor="comentario">Tu idea o comentario</label>
              <textarea id="comentario" name="comentario" rows="4" value={form.comentario} onChange={actualizarCampo} placeholder="Escribe aquí tu mensaje..." required />
              <button className="button" type="submit" disabled={enviando}>{enviando ? "Enviando..." : "Enviar mensaje"}</button>
              {respuesta && <p className="form-response" role="status">{respuesta}</p>}
            </form>
          </div>
        </section>
      </main>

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

export default App;