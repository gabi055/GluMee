from fastapi import APIRouter, Depends, File, Form, UploadFile

from app.auth import get_uid

router = APIRouter(prefix="/menus", tags=["menus"])

MOCK = {
    "estado": "ok",
    "legible": True,
    "calidad_imagen": "buena",
    "secciones_no_leidas": [],
    "platillos": [
        {"nombre": "Pechuga a la plancha", "tipo": "platillo",
         "descripcion": "Con ensalada y verduras", "precio": "$145",
         "compatibilidad": "alta", "puntaje": 88,
         "razon": "Proteína magra y verduras, sin fritura.", "estimado": False},
        {"nombre": "Enchiladas suizas", "tipo": "platillo",
         "descripcion": None, "precio": "$130",
         "compatibilidad": "media", "puntaje": 52,
         "razon": "Se supone: tortilla de maíz con crema y queso gratinado.", "estimado": True},
        {"nombre": "Papas a la francesa", "tipo": "platillo",
         "descripcion": None, "precio": "$70",
         "compatibilidad": "baja", "puntaje": 20,
         "razon": "Se supone: frituras y carbohidrato refinado.", "estimado": True},
        {"nombre": "Agua de jamaica", "tipo": "bebida",
         "descripcion": None, "precio": "$35",
         "compatibilidad": "media", "puntaje": 55,
         "razon": "Se supone: lleva azúcar añadida.", "estimado": True},
        {"nombre": "Café americano", "tipo": "bebida",
         "descripcion": None, "precio": "$40",
         "compatibilidad": "alta", "puntaje": 90,
         "razon": "Café sin azúcar añadida.", "estimado": False},
        {"nombre": "Pastel de chocolate", "tipo": "postre",
         "descripcion": None, "precio": "$75",
         "compatibilidad": "baja", "puntaje": 10,
         "razon": "Harina refinada y azúcar.", "estimado": False},
    ],
}


@router.post("/analizar")
async def analizar(
    imagen: UploadFile = File(...),
    restaurante: str | None = Form(None),
    uid: str = Depends(get_uid),
):
    return MOCK