# ADR 0004: Decisiones de producto y datos del Hito 2
- Fecha: 2026-11
- Decisiones:
  1. **Glucosa solo en mg/dL**, rango válido 20 a 600. Simplifica la validación de la primera versión.
  2. **Fechas con zona horaria**: la app envía `fecha_hora` con zona; el servidor rechaza fechas futuras (margen de 2 min) y guarda en UTC.
  3. **Hidratación en ml** (botones de 250, 500 y 1000 ml; `meta_ml` opcional de 500 a 6000). Reemplaza el diseño original en vasos.
  4. **Criterios alimentarios: lista cerrada de 4** (`carbs_refinados`, `bebidas_azucaradas`, `proteina_verduras`, `frituras`). 
  5. **Alergias: texto libre con límites** (máx. 10, 40 caracteres c/u). Solo se muestran como alerta con aviso de preguntar al mesero. **No se envían al VLM** (datos mínimos y no declarar un platillo como «seguro»).
  6. **Package de Android** `com.glumee.app` (no se puede cambiar tras publicar en Google Play).
  7. **Monorepo** `GluMee/` con `backend/`, `mobile/`, `spike/` y `docs/`.
- Pendiente: la coincidencia de alergias contra la respuesta del VLM se hará en el backend comparando texto sin acentos ni mayúsculas (enero).
