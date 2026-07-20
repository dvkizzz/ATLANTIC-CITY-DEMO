# Cambios realizados — CASINO (Atlantic City)

Proyecto dividido en dos partes, mejoradas por separado (backend con API real, frontend con localStorage), sin conectarlas todavía.

## 🐛 Bugs reales que arreglé (rompían el proyecto)

1. **`routes/auth.js` insertaba en una columna `name` que no existe.** El schema usa `firstName`/`lastName`. El registro nunca iba a funcionar.
2. **Tabla `employees` no existía** en `db/init.js` aunque `routes/admin.js` ya tenía endpoints que la usaban → error "no such table". Agregué la tabla.
3. **`GET /transactions` ordenaba por `created_at`**, pero la columna real es `createdAt` → error de SQLite. Corregido.

## 🔒 Backend — seguridad

- **JWT_SECRET centralizado** en `config.js`, ya no hardcodeado ni duplicado en dos archivos. En producción, si falta, el servidor **no arranca** (antes usaba `'supersecretkey'` como fallback silencioso).
- **CORS restringido** por variable de entorno (`CORS_ORIGINS`) en vez de abierto a cualquier origen.
- **Rate limiting** en `/login` y `/register` (10 intentos / 15 min) para dificultar fuerza bruta.
- **Helmet** agregado en `server.js` para cabeceras HTTP de seguridad.
- **Validaciones de entrada** (`utils/validators.js`): formato de email, fuerza de contraseña, números positivos, strings no vacíos — aplicadas en auth y admin.
- **Mensajes de login genéricos**: ya no revela si falló por email inexistente o contraseña incorrecta.
- **`.env.example` + `.gitignore`**: agregué ambos. El repo no tenía `.gitignore`, así que `node_modules`, `.env` o la base `.db` se podían haber subido por error.
- **Paginación** en `GET /transactions` (antes devolvía todo sin límite).

## 🎨 Frontend — XSS

Encontré que **9 páginas** insertaban datos del usuario (nombre, email) directo en `innerHTML` sin escapar — por ejemplo, alguien podía registrarse con `firstName = "<img src=x onerror=alert(1)>"` y ejecutar código en el panel de cualquier admin que viera esa actividad o la lista de usuarios.

- Agregué `CasinoApp.escapeHtml()` en `app.js`, reutilizable en todo el proyecto.
- Arreglé el `toast()` global (usaba `innerHTML`, ahora usa `textContent`).
- Apliqué `escapeHtml()` en los puntos donde se renderizan nombres/emails/datos de juegos: `admin-usuarios.html`, `admin-reportes.html`, `admin.html`, `dashboard.html`, `admin-juegos.html`, `index.html`, y en los mensajes de actividad (`logActivity`) de `app.js`.

## ⚠️ Cosas que dejé como nota, no las toqué

- El **frontend sigue sin conectarse a la API real** del backend (localStorage sigue siendo la fuente de datos) — como pediste, quedan separados por ahora.
- Los montos de dinero siguen como `REAL` en SQLite (no como enteros/centavos). Para este proyecto no es crítico, pero si en algún momento manejás dinero real, vale la pena migrarlo.
- No pude correr `npm install` completo en este entorno porque `better-sqlite3` necesita compilar contra `nodejs.org` y esa red no está disponible acá — pero validé la sintaxis de **todos** los archivos backend y de los bloques JS modificados en el frontend, y no hay errores.

## Cómo levantarlo

```bash
cp .env.example .env
# completá JWT_SECRET (o dejalo vacío en desarrollo, se genera uno automático)
npm install
npm start
```
