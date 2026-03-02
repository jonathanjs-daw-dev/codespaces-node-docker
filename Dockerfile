# Usa una imagen oficial de Node.js (versión 20) ligera basada en Alpine Linux
FROM node:20-alpine
# Define el directorio de trabajo dentro del contenedor
WORKDIR /app
# Copia SOLO el package.json al contenedor (para instalar dependencias)
COPY package.json .
# Instala dependencias (Express) dentro del contenedor
RUN npm install
# Copia el archivo del servidor al contenedor
COPY index.js .
# Documenta que el contenedor usará el puerto 3000 (informativo)
EXPOSE 3000
# Comando por defecto al arrancar el contenedor: ejecuta "npm start"
CMD ["npm", "start"]