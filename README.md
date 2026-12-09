# PTT Rewind 2026

Sitio estático del Rewind 2026 de Pereira Tech Talks: https://zeryn-ptt.github.io/ptt-rewind-2026/

- Solo contiene estadísticas **agregadas** de los grupos de WhatsApp (sin mensajes, teléfonos ni alias) e información pública de pereiratechtalks.org.
- `config.js`:
  - `SHOW_AWARD_NAMES`: `true` muestra el nombre del ganador en los "Premios del parche"; `false` los vuelve anónimos ("Alguien del parche 😉").
  - `AWARD_NAME_STYLE`: `'full'` muestra nombre + apellido (o el nombre visible de WhatsApp, p. ej. "Juan Alejandro (Barto)") cuando se conoce; `'first'` muestra solo el primer nombre. Los nombres viven en `awards-names.json` (cada premio tiene `name` y `first`).
  - `SHOW_MIEMBROS_DESTACADOS`: sección "Miembros destacados" (desactivada).
- Ver todo sin animaciones: `?all`.
