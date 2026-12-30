// Clase 7 · Pruebas de la API
// Primero levanta el servidor en otra terminal: node servidor.js
// Luego ejecuta: node probar-api.js
// Para probar otro puerto: PORT=3001 node probar-api.js
//
// Las pruebas crean postulaciones. Al terminar, el script deja
// db/postulaciones.json igual que al inicio.

const fs = require("node:fs");
const path = require("node:path");

const PUERTO = Number(process.env.PORT) || 3000;
const BASE = "http://localhost:" + PUERTO;
const RUTA_DB = path.join(__dirname, "db", "postulaciones.json");

let fallas = 0;

function revisar(descripcion, condicion, detalle) {
  if (condicion) {
    console.log("OK    " + descripcion);
  } else {
    fallas++;
    console.log("FALLA " + descripcion + (detalle ? " → " + detalle : ""));
  }
}

async function enviarPost(datos) {
  const respuesta = await fetch(BASE + "/api/postulaciones", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos),
  });
  return { status: respuesta.status, body: await respuesta.json() };
}

async function main() {
  const respaldo = fs.readFileSync(RUTA_DB, "utf8");
  try {
    // 1. GET devuelve 200 y una lista
    const rGet = await fetch(BASE + "/api/postulaciones");
    const lista = await rGet.json();
    revisar("GET /api/postulaciones responde 200", rGet.status === 200, "respondió " + rGet.status);
    revisar("GET devuelve una lista", Array.isArray(lista));
    console.log("      Postulaciones al inicio: " + lista.length);

    // 2. POST válido devuelve 201 y la postulación creada
    const valida = { nombre: "Francisca Silva", rut: "55.555.555-5", curso: "Curso de cocina" };
    const rPost = await enviarPost(valida);
    revisar("POST válido responde 201", rPost.status === 201, "respondió " + rPost.status + " " + JSON.stringify(rPost.body));
    revisar("POST válido devuelve la postulación con id y estado pendiente", Boolean(rPost.body.id) && rPost.body.estado === "pendiente");

    // 3. La nueva postulación aparece en el listado
    const despues = await (await fetch(BASE + "/api/postulaciones")).json();
    revisar("La lista tiene una postulación más", despues.length === lista.length + 1, "antes " + lista.length + ", después " + despues.length);

    // 4. POST sin nombre devuelve 400
    const rSinNombre = await enviarPost({ nombre: "", rut: "55.555.555-5", curso: "Curso de cocina" });
    revisar("POST sin nombre responde 400", rSinNombre.status === 400, "respondió " + rSinNombre.status);
    console.log("      Mensaje: " + rSinNombre.body.error);

    // 5. POST con RUT mal escrito devuelve 400
    const rRutMalo = await enviarPost({ nombre: "Pedro Soto", rut: "12345", curso: "Curso de cocina" });
    revisar("POST con RUT inválido responde 400", rRutMalo.status === 400, "respondió " + rRutMalo.status);
    console.log("      Mensaje: " + rRutMalo.body.error);

    // TODO (tarea): agrega aquí pruebas para el campo correo
  } finally {
    fs.writeFileSync(RUTA_DB, respaldo, "utf8");
  }

  console.log(fallas === 0 ? "\nTodas las pruebas pasaron." : "\nPruebas fallidas: " + fallas);
  process.exitCode = fallas === 0 ? 0 : 1;
}

main().catch((error) => {
  console.error("No se pudo conectar con " + BASE + ". ¿Está corriendo node servidor.js?");
  console.error(error.message);
  process.exitCode = 1;
});
