// Servidor estático mínimo, sin dependencias externas.
// Sirve los archivos de esta carpeta para que el navegador pueda cargar app.js.
// Uso: node servidor-estatico.js   →   abre http://localhost:5500
// Para detenerlo: Ctrl + C

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PUERTO = Number(process.env.PORT) || 5500;
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8" };

http
  .createServer((req, res) => {
    const pedido = decodeURIComponent(req.url.split("?")[0]);
    const archivo = path.join(__dirname, pedido === "/" ? "index.html" : pedido);
    if (!archivo.startsWith(__dirname)) {
      res.writeHead(403);
      return res.end("Prohibido");
    }
    fs.readFile(archivo, (error, contenido) => {
      if (error) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("No encontrado: " + pedido);
      }
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo)] || "application/octet-stream" });
      res.end(contenido);
    });
  })
  .listen(PUERTO, () => console.log("Mini app disponible en http://localhost:" + PUERTO));
