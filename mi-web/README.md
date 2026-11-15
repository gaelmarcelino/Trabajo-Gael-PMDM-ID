
# Teitos - Portal de Alquiler Asequible

Para ejecutar el proyecto es necesario tener instalados:

- Node.js
- npm

## Instalación y ejecución

1. Descargar el proyecto desde GitHub o descomprimir el ZIP.

2. Abrir una terminal dentro de la carpeta `mi-web`, donde está el archivo `package.json`.

3. Instalar las dependencias:

```bash
npm install
```

4. Restaurar la base de datos original:

```bash
npm run reset-datos
```

5. Iniciar la aplicación React y el servidor de datos:

```bash
npm start
```

6. Abrir el navegador en:

http://localhost:5173

El servidor de datos se ejecuta en:

http://localhost:3001

## Funcionamiento

La aplicación permite buscar viviendas, consultar convocatorias, ver detalles de las viviendas y realizar solicitudes.

También permite consultar, modificar y retirar solicitudes.

- El comando `npm run reset-datos` restaura la base de datos y elimina las solicitudes de prueba.

Para detener la aplicación, pulsar `Ctrl + C`.




