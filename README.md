# 🎬 WatchParty — Guía de instalación y uso

Sincroniza videos con tus amigos en tiempo real. Chat incluido.

---

## 📁 Estructura de archivos

```
watchparty/
├── server.js          ← Servidor (Node.js + Socket.io)
├── package.json       ← Dependencias
├── public/
│   └── index.html     ← La app completa (frontend)
└── README.md          ← Esta guía
```

---

## 🚀 PASO A PASO — Instalación local (para probar tú solo)

### Paso 1 — Instala Node.js
Descárgalo de: https://nodejs.org (versión LTS, la recomendada)
Cuando termines, abre una terminal y comprueba que funciona:
```
node --version
```

### Paso 2 — Coloca los archivos
Crea una carpeta llamada `watchparty` en tu escritorio.
Dentro crea otra carpeta llamada `public`.
Copia los archivos así:
- `server.js` → dentro de `watchparty/`
- `package.json` → dentro de `watchparty/`
- `index.html` → dentro de `watchparty/public/`

### Paso 3 — Instala las dependencias
Abre una terminal en la carpeta `watchparty` y ejecuta:
```
npm install
```
Esto descargará Express y Socket.io (espera unos segundos).

### Paso 4 — Arranca el servidor
En la misma terminal ejecuta:
```
node server.js
```
Verás: 🎬 WatchParty corriendo en http://localhost:3000

### Paso 5 — Abre la app
Abre tu navegador y ve a: http://localhost:3000

---

## 🌍 COMPARTIR CON AMIGOS (despliegue en la nube — GRATIS)

Para que tus amigos puedan entrar desde sus casas necesitas subir la app a internet.
La opción más fácil y gratuita es **Railway**.

### Opción A — Railway (recomendado, gratis)

1. Crea cuenta en https://railway.app (puedes entrar con GitHub)

2. Instala Git si no lo tienes: https://git-scm.com

3. En tu carpeta `watchparty`, abre una terminal y ejecuta:
```
git init
git add .
git commit -m "WatchParty inicial"
```

4. En Railway, haz clic en "New Project" → "Deploy from GitHub repo"
   - Si no tienes repo en GitHub, usa "Deploy from local" o crea un repo primero en github.com

5. Railway detectará Node.js automáticamente y ejecutará `npm start`

6. Cuando termine, Railway te dará una URL tipo:
   `https://watchparty-xxxx.up.railway.app`

7. ¡Comparte esa URL con tus amigos! Todos entran a la misma web.

### Opción B — Render (también gratis)

1. Crea cuenta en https://render.com

2. Sube tu código a GitHub primero (crea un repo)

3. En Render: "New" → "Web Service" → conecta tu repo

4. Configuración:
   - Build Command: `npm install`
   - Start Command: `node server.js`

5. Render te da una URL pública gratuita.

---

## 🎮 Cómo usar la app

### Crear una sala:
1. Escribe tu nombre
2. Haz clic en "Crear sala"
3. Aparecerá un código (ej: `AB3K7M`)
4. Comparte ese código con tus amigos

### Unirse a una sala:
1. Escribe tu nombre
2. Escribe el código que te pasaron
3. Haz clic en "Unirse"

### Ver un video juntos:
1. En la barra de arriba, pega la URL del video
   Ejemplos:
   - YouTube: https://www.youtube.com/watch?v=ID
   - Twitch: https://www.twitch.tv/canal
   - Cualquier web con reproductor
2. Pulsa → o Enter
3. El video se carga para TODOS en la sala al mismo tiempo

### Chat:
- Escribe en el cuadro de la derecha y pulsa Enter
- El botón "Chat" de arriba lo muestra u oculta

---

## ⚠️ Nota importante sobre sitios web

Algunos sitios como Netflix, Disney+ o HBO bloquean ser mostrados dentro de otras webs (por razones de seguridad llamadas "X-Frame-Options").
Esto no es un error de la app, es una protección de esos servicios.

Funciona bien con:
✅ YouTube (www.youtube.com)
✅ Twitch
✅ Vimeo
✅ Dailymotion
✅ La mayoría de webs de streaming sin DRM
✅ Cualquier URL directa de video (.mp4, etc.)

---

## 🛠 Problemas comunes

**"node no se reconoce"** → Reinstala Node.js y reinicia la terminal

**"puerto 3000 en uso"** → Cambia el puerto en server.js: `const PORT = 3001`

**"mis amigos no pueden entrar"** → Necesitas desplegarlo en Railway/Render (ver arriba).
  En local solo funciona en tu misma red wifi.

**El video no carga** → Prueba con otra URL. Algunos sitios bloquean el iframe.

---

## 📝 Requisitos

- Node.js 18 o superior
- npm (viene con Node.js)
- Navegador moderno (Chrome, Firefox, Edge, Safari)
