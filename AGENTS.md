# kodigo-music

SPA de música tipo Spotify/Apple Music, versión sencilla. Tarea académica: funcional, ordenada y publicada.
Nombre visible de la app: **Kodigo Music** (el diseño de `references/` dice "Sonica": cámbialo siempre).

## Reglas del agente
- Haz solo lo que se pide. Nada extra.
- No toques archivos que no sean necesarios para la tarea.
- No instales dependencias sin pedir permiso.
- No leas archivos innecesarios (ni `node_modules`, ni `.env`).
- Respuestas cortas, sin explicaciones largas.
- Al terminar cada tarea, da un resumen de **5 líneas** de lo que hiciste.

## Stack y restricciones
- React + Vite + **JavaScript** (sin TypeScript).
- **CSS normal** con variables. Sin Tailwind ni librerías de UI. (Los HTML de Stitch usan Tailwind: no lo copies, solo imita el aspecto.)
- Gestor de paquetes: **pnpm** (nunca npm ni yarn). Dev: `pnpm dev`.
- Rutas con `react-router-dom` (instalar solo cuando se pida).
- Solo componentes funcionales y hooks.
- Íconos: Material Symbols Outlined (link de Google Fonts en `index.html`). Fuentes: Fraunces (títulos), Overpass (texto), Azeret Mono (tiempos).

## Requisitos de la tarea (no los rompas)
- Rutas: `/` Inicio, `/buscador`, `/biblioteca`, `/reproductor`.
- Mínimo 2 componentes reutilizables (SongCard, SongRow, etc.).
- Estado con `useState`/`useEffect`. El estado compartido (reproductor, favoritos, playlists) vive en `App.jsx` y baja por props.
- Formulario "Crear playlist" con validaciones: ningún campo vacío (`trim()`), mensaje de error junto al campo, no se envía con errores.
- Responsive: mobile-first, media queries. Se ve bien en celular y escritorio.

## API de música: iTunes Search (sin clave)
- Solo en `src/api/itunes.js` (único lugar con `fetch`).
- Endpoint: `https://itunes.apple.com/search?term=<texto>&media=music&entity=song&limit=20&country=US`
- Usa `encodeURIComponent` en `term`. Respuesta: `results[]`.
- Campos: `trackId`, `trackName`, `artistName`, `collectionName`, `artworkUrl100`, `previewUrl`, `trackTimeMillis`, `primaryGenreName`, `releaseDate`.
- Límite aproximado de 20 llamadas por minuto: busca con debounce (500 ms), no llames en cada render, y cancela la petición anterior con `AbortController`.
- Sin portada → placeholder. Sin `previewUrl` → botón de reproducir deshabilitado.
- Audio: un solo `<audio>` en el reproductor, con `previewUrl` (fragmento de muestra, no la canción completa).
- Errores y estados (cargando, sin resultados, error) siempre en español y visibles.

## Estructura
- `src/api/` → `itunes.js`.
- `src/components/` → Sidebar, Topbar, PlayerBar, SongCard, SongRow, PlaylistCard, PlaylistForm, StatusMessage… cada uno con su `.css`.
- `src/pages/` → Home, Search, Library, Player.
- `src/hooks/` → `useSongs`, `useDebounce`.
- `src/styles/` → `variables.css` (única fuente de colores, fuentes, radios) y `global.css`. Se importan en `main.jsx`.
- `src/App.jsx` → estado compartido y rutas.
- `references/` → `inicio.png`, `reproductor.png`, `biblioteca.png`, `busqueda.png` (fuera de `src`).

## Diseño (`references/`)
- Solo abre la imagen relevante, y solo si la tarea es de estilos/UI.
- Colores y fuentes **una sola vez** en `variables.css`. Los componentes usan `var(--...)`, sin valores fijos.
- Fuera de alcance (no los construyas): letra sincronizada, "FLAC 24-bit", descargas sin conexión, tema oscuro.

## Despliegue (solo cuando se pida)
- Hosting gratuito: Vercel o Netlify.
- Con `BrowserRouter` añade la regla SPA para que las rutas no den 404 al recargar:
  - Netlify: `public/_redirects` con `/* /index.html 200`.
  - Vercel: `vercel.json` con rewrite de todas las rutas a `/index.html`.
- Antes de desplegar corre `pnpm build` y reporta los errores sin corregirlos.
