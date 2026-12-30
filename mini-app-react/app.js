// Clase 6 · Mini app React de postulaciones
// Este archivo usa JSX: parece HTML, pero es JavaScript.
// Babel (vendor/babel.min.js) lo traduce en el navegador.
// Abre la página con: node servidor-estatico.js  →  http://localhost:5500

// Componente: una función que devuelve JSX.

const { useState } = React;

function App() {
  const [filtro, setFiltro] = useState("todas");

  return (
    <main className="contenedor">
      <header className="encabezado">
        <h1>Postulaciones a cursos</h1>
        <p>Total de postulaciones: {POSTULACIONES.length}</p>
      </header>

      <section className="listado">
        {/* TODO (Ejercicio 4): muestra una <TarjetaPostulacion /> por cada postulación */}
        <ul className="tarjetas">
          {POSTULACIONES.map((postulacion) => (
            <TarjetaPostulacion
              key={postulacion.id}
              postulacion={postulacion}
              nombre="este es el nombre de la postulacion"
            />
          ))}
        </ul>
      </section>
    </main>
  );
}

// Monta la aplicación dentro del div#root de index.html
const raiz = ReactDOM.createRoot(document.getElementById("root"));
raiz.render(<App />);
