// Importa la librería Express (framework para crear servidores web en Node)
const express = require("express");
// Crea una aplicación/servidor Express
const app = express();
// Define el puerto donde escuchará el servidor dentro del contenedor
const PORT = 3000;
// Define una ruta GET para la raíz "/"
app.get("/", (req, res) => {
// Cuando alguien visite "/", responde con este texto
res.send("Hola desde Docker en Codespaces");
});
// Arranca el servidor
// "0.0.0.0" = escucha en todas las interfaces de red del contenedor (necesario para Codespaces/puertos)
app.listen(PORT, "0.0.0.0", () => {
// Mensaje en consola para confirmar que el servidor está arriba
console.log(`Servidor escuchando en puerto ${PORT}`);
});