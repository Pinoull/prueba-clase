// Clase 7 · Mini API de postulaciones
// Servidor HTTP sin dependencias externas: usa solo módulos incluidos en Node.
// - Sirve la página public/index.html
// - GET  /api/postulaciones  → devuelve la lista guardada en db/postulaciones.json
// - POST /api/postulaciones  → valida los datos y guarda una postulación nueva
//
// Ejecuta con: node servidor.js   →   abre http://localhost:3000
// Para detenerlo: Ctrl + C
// Para usar otro puerto: PORT=3001 node servidor.js

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PUERTO = Number(process.env.PORT) || 3000;
const RUTA_DB = path.join(__dirname, "db", "postulaciones.json");
const RUTA_PUBLIC = path.join(__dirname, "public");

// ---------- "Base de datos" en un archivo JSON ----------

function leerPostulaciones() {
  return JSON.parse(fs.readFileSync(RUTA_DB, "utf8"));
}

function guardarPostulaciones(lista) {
  fs.writeFileSync(RUTA_DB, JSON.stringify(lista, null, 2) + "\n", "utf8");
}

// ---------- Utilidades HTTP ----------

function responderJson(res, codigo, datos) {
  res.writeHead(codigo, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(datos));
}

function leerBodyJson(req) {
  return new Promise((resolve, reject) => {
    let texto = "";
    req.on("data", (parte) => {
      texto += parte;
    });
    req.on("end", () => {
      try {
        resolve(texto ? JSON.parse(texto) : {});
      } catch (error) {
        reject(new Error("El body no es JSON válido"));
      }
    });
    req.on("error", reject);
  });
}

function servirArchivo(res, archivo) {
  const ruta = path.join(RUTA_PUBLIC, archivo);
  fs.readFile(ruta, (error, contenido) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("No encontrado");
    }
    const tipo = ruta.endsWith(".css") ? "text/css; charset=utf-8" : "text/html; charset=utf-8";
    res.writeHead(200, { "Content-Type": tipo });
    res.end(contenido);
  });
}

// ---------- Validación en el servidor ----------

function textoLimpio(valor) {
  return typeof valor === "string" ? valor.trim() : "";
}

// Devuelve un mensaje de error, o null si los datos son válidos.
function validarPostulacion(datos) {
  if (!textoLimpio(datos.nombre)) return "El nombre es obligatorio";
  if (!textoLimpio(datos.rut)) return "El RUT es obligatorio";
  if (!/^\d{1,2}\.\d{3}\.\d{3}-[\dkK]$/.test(textoLimpio(datos.rut))) {
    return "El RUT debe tener el formato 12.345.678-9";
  }
  if (!textoLimpio(datos.curso)) return "El curso es obligatorio";
  // TODO (tarea): valida aquí que el correo venga y tenga un formato básico (debe incluir "@")
  return null;
}

// ---------- Rutas de la API ----------

function listarPostulaciones(req, res) {
  const lista = leerPostulaciones();
  responderJson(res, 200, lista);
}

async function crearPostulacion(req, res) {
  let datos;
  try {
    datos = await leerBodyJson(req);
  } catch (error) {
    return responderJson(res, 400, { error: error.message });
  }

  const errorValidacion = validarPostulacion(datos);
  if (errorValidacion) {
    return responderJson(res, 400, { error: errorValidacion });
  }

  const lista = leerPostulaciones();
  const nuevoId = lista.reduce((maximo, p) => Math.max(maximo, p.id), 0) + 1;
  const nueva = {
    id: nuevoId,
    nombre: textoLimpio(datos.nombre),
    rut: textoLimpio(datos.rut),
    curso: textoLimpio(datos.curso),
    estado: "pendiente",
    creado_en: new Date().toISOString(),
    // TODO (tarea): guarda aquí el correo recibido
  };
  lista.push(nueva);
  guardarPostulaciones(lista);

  responderJson(res, 201, nueva);
}

// ---------- Servidor ----------

const servidor = http.createServer(async (req, res) => {
  const ruta = req.url.split("?")[0];
  console.log(req.method, ruta);

  try {
    if (ruta === "/api/postulaciones" && req.method === "GET") {
      return listarPostulaciones(req, res);
    }
    if (ruta === "/api/postulaciones" && req.method === "POST") {
      return await crearPostulacion(req, res);
    }
    if (ruta.startsWith("/api/")) {
      return responderJson(res, 404, { error: "Ruta no encontrada" });
    }
    if (req.method === "GET") {
      return servirArchivo(res, ruta === "/" ? "index.html" : ruta.slice(1));
    }
    responderJson(res, 405, { error: "Método no permitido" });
  } catch (error) {
    console.error(error);
    responderJson(res, 500, { error: "Error interno del servidor" });
  }
});

servidor.listen(PUERTO, () => {
  console.log("Servidor escuchando en http://localhost:" + PUERTO);
});
