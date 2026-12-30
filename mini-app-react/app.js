// Clase 6 · Mini app React de postulaciones
// Este archivo usa JSX: parece HTML, pero es JavaScript.
// Babel (vendor/babel.min.js) lo traduce en el navegador.
// Abre la página con: node servidor-estatico.js  →  http://localhost:5500

// Componente: una función que devuelve JSX.

const {useState} = React;

function App() {
  const [filtro, setFiltro] = useState("todas")
  return (
    <main className="contenedor">
      <header className="encabezado">
        <h1>Postulaciones a cursos</h1>
        <p>Total de postulaciones: {POSTULACIONES.length}</p>
      </header>

      <section className="listado">
        <h2>Listado</h2>
        {/* TODO (Ejercicio 4): muestra una <TarjetaPostulacion /> por cada postulación */}
        <ul className="tarjetas">
          {POSTULACIONES.map((postulacion) => (
            <TarjetaPostulacion key={postulacion.id} postulacion={postulacion} />
          ))}
        </ul>
      </section>
    </main>
  );
}

// TODO (Ejercicio 3): crea aquí el componente TarjetaPostulacion que reciba la prop "postulacion"

function TarjetaPostulacion({postulacion}) {
  return (
    <li className="tarjeta">
      <div>
        <h3>{postulacion.nombre}</h3>
        <p>{postulacion.id} · RUT: {postulacion.rut}</p>
        <p>{postulacion.curso}</p>
      </div>
      <BadgeEstado estado={postulacion.estado}/> {/*ejercicio 5 */}
    </li>
  );
}

// TODO (Ejercicio 5): crea aquí el componente BadgeEstado que reciba la prop "estado"
function BadgeEstado({estado}){

  let clase = "badge badge-pendiente";

//  if (estado == estado.includes("aprobad")){
  if (estado === "aprobada"){
    clase = "badge badge-aprobada";
  } 
  else if(estado === "rechazada"){
    //clase = `badge badge-${estado}`; lo queria hacer asi pero me di cuenta que no sirve mucho, ni es util
    clase = "badge badge-rechazada";
  }
  return <span className={clase}>{estado}</span>;
}
// TODO (Ejercicio 6): agrega botones de filtro por estado usando useState

// Monta la aplicación dentro del div#root de index.html
const raiz = ReactDOM.createRoot(document.getElementById("root"));
raiz.render(<App />);
