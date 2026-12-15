# ADR 0003: Hosting del backend en Render con Docker
- Fecha: 2026-12
- Decisión: el backend (FastAPI) se despliega en Render como Web Service con Docker, desplegando desde la rama `main`. Durante noviembre se desarrolló en local con `.venv`.
- Configuración: Root Directory `backend`, Dockerfile `./Dockerfile`, imagen `python:3.14-slim` (el `.venv` usa Python 3.14.4).
- Secretos: la llave de Firebase se sube como **Secret File** de Render (`/etc/secrets/serviceAccountKey.json`) y la variable `FIREBASE_CREDENTIALS` apunta a esa ruta. La llave no entra en la imagen (`.dockerignore`) ni en el repositorio (`.gitignore`).
- Motivo: cumplir RNF-08 (nivel gratuito o bajo costo) y RNF-09 (backend contenerizado). Render construye la imagen en sus servidores, así que no se necesita Docker en las laptops.
- Consecuencias:
  - Plan gratuito con arranque en frío: tras un periodo sin tráfico la primera petición tarda. Medición: **12.15 s** tras 39 minutos de reposo.
