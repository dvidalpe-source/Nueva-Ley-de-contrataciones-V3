# Especialista LGCP — Ley N.º 32069

PWA de consultas especializadas sobre la **Ley General de Contrataciones Públicas del Perú (Ley N.º 32069)** y su **Reglamento (D.S. N.º 009-2025-EF)**, con la norma completa embebida y un chat experto impulsado por la API de Anthropic (Claude).

## Contenido normativo incluido

| Norma | Unidades |
|---|---|
| Ley N.º 32069 (modificaciones al 05/12/2025) | 100 artículos + 41 disposiciones complementarias |
| Reglamento — D.S. N.º 009-2025-EF (El Peruano, 22/01/2025) | 389 artículos + 37 disposiciones complementarias |
| Anexo I del Reglamento | 94 definiciones (glosario) |

El texto completo funciona **sin conexión**. Solo el chat requiere internet.

## Cómo funciona el chat

1. La consulta del usuario se analiza localmente (búsqueda por términos y detección de referencias del tipo "artículo 64 del reglamento").
2. Se recuperan hasta 8 artículos relevantes de la Ley y el Reglamento, más definiciones del glosario.
3. Esos extractos se envían como contexto a la API de Anthropic (`claude-sonnet-4-6`) junto con la consulta.
4. La respuesta cita las fuentes con el formato `[Ley art. N]` / `[Regl. art. N]`; cada cita es un chip tocable que abre el texto oficial completo del artículo.

## Despliegue en GitHub Pages

1. Crea un repositorio (por ejemplo `especialista-lgcp`) y sube **todo el contenido de esta carpeta** a la raíz.
2. En *Settings → Pages*, elige la rama `main` y carpeta `/ (root)`.
3. La app quedará en `https://dvidalpe-source.github.io/especialista-lgcp/`.

Las rutas del `manifest.json` y del service worker son **relativas (`./`)**, por lo que funcionan en subdirectorios de GitHub Pages sin cambios.

> Si el paso *deploy* de Pages falla pero el *build* pasó, suele ser un problema transitorio de infraestructura: reejecuta el job fallido.

## Clave API

- Se ingresa desde **Ajustes ⚙** dentro de la app y se guarda solo en `localStorage` del dispositivo. Nunca va en el código.
- Manejo de errores incluido: 401 (clave inválida), 429 (límite de uso), 5xx/529 (servicio saturado) y falta de conexión.
- La clave se obtiene en `console.anthropic.com` (distinto de claude.ai).

## Actualizaciones

- **Si cambias cualquier archivo**, sube la versión del caché en `sw.js` (`lgcp-v2` → `lgcp-v2`) para que los usuarios reciban la actualización.
- **Si se modifica la Ley o el Reglamento**, regenera `ley.js` / `reglamento.js` a partir de los PDF actualizados y sube la versión del caché.
- **No cambies el `id` del manifest** (`com.dvidalpe.lgcp`) después de publicar o empaquetar con PWABuilder.

## Estructura

```
index.html      → app completa (UI + lógica del chat + búsqueda local)
ley.js          → window.DATA_LEY  (Ley 32069 estructurada)
reglamento.js   → window.DATA_REG  (Reglamento estructurado + glosario)
manifest.json   → manifest PWA (rutas relativas)
sw.js           → service worker (caché versionado lgcp-v2)
icon-*.png     → íconos 192, 512 y maskable (en la raíz)
```

## Aviso

Las respuestas del asistente son orientación referencial: no constituyen asesoría legal ni sustituyen las opiniones del OECE ni el texto oficial publicado en El Peruano.
