from zoneinfo import ZoneInfo, ZoneInfoNotFoundError
from pydantic import AwareDatetime, BaseModel
from datetime import datetime, timezone, time, timedelta
from enum import Enum
from typing import Optional, Literal

from fastapi import APIRouter, Depends, HTTPException, Query
from firebase_admin import firestore
from google.cloud.firestore_v1.base_query import FieldFilter

from app.auth import get_uid
from app.modelos import Actividad, Alimentacion, Glucosa, Hidratacion

router = APIRouter(prefix="/registros", tags=["registros"])

class TipoRegistro(str, Enum):
    glucosa = "glucosa"
    alimentacion = "alimentacion"
    actividad = "actividad"
    hidratacion = "hidratacion"
    
class ResumenGlucosa(BaseModel):
    n: int
    promedio: Optional[int]
    min: Optional[int]
    max: Optional[int]
    
class ResumenComida(BaseModel):
    nombre: str
    tipo_comida: str
    hora: str
    
class ResumenDia(BaseModel):
    fecha:str
    glucosa: ResumenGlucosa
    actividad_min: int
    hidratacion_ml: int
    comidas: list[ResumenComida]
    
class Resumen(BaseModel):
    dias:int
    zona:str
    desde:str
    hasta:str
    por_dia: list[ResumenDia]


def _coleccion(uid: str, nombre: str):
    return firestore.client().collection("usuarios").document(uid).collection(nombre)


def _guardar(uid: str, nombre: str, modelo):
    datos = modelo.model_dump()
    datos["fecha_hora"] = datos["fecha_hora"].astimezone(timezone.utc)  
    datos["creado_en"] = datetime.now(timezone.utc)
    _, ref = _coleccion(uid, nombre).add(datos)
    return {"id": ref.id, **datos}


@router.post("/glucosa", status_code=201)
def crear_glucosa(registro: Glucosa, uid: str = Depends(get_uid)):
    return _guardar(uid, "glucosa", registro)


@router.post("/alimentacion", status_code=201)
def crear_alimentacion(registro: Alimentacion, uid: str = Depends(get_uid)):
    return _guardar(uid, "alimentacion", registro)


@router.post("/actividad", status_code=201)
def crear_actividad(registro: Actividad, uid: str = Depends(get_uid)):
    return _guardar(uid, "actividad", registro)


@router.post("/hidratacion", status_code=201)
def crear_hidratacion(registro: Hidratacion, uid: str = Depends(get_uid)):
    return _guardar(uid, "hidratacion", registro)

@router.get("/resumen", response_model=Resumen)
def resumen(
    dias: int = Query(7),
    tz: str = Query("America/Mexico_City"),
    uid: str = Depends(get_uid),
): 
    if dias not in (7, 14, 30):
        raise HTTPException(status_code=422, detail="'dias' debe ser 7, 14 o 30.")

    try:
        zona = ZoneInfo(tz)
    except(ZoneInfoNotFoundError, ValueError):
        raise HTTPException(status_code=422, detail="Zona horaria inválida.")
    
    hoy =datetime.now(zona).date()
    primer_dia = hoy -timedelta(days=dias -1)
    inicio_utc = datetime.combine(primer_dia, time.min, tzinfo =zona).astimezone(timezone.utc)
    
    def leer(nombre: str):
        consulta = _coleccion(uid, nombre).where(
            filter=FieldFilter("fecha_hora", ">=", inicio_utc)
        )
        return [d.to_dict() for d in consulta.stream()]
    
    por_dia = {}
    for i in range(dias):
        f = primer_dia + timedelta(days=i)
        por_dia[f] = {"fecha": f.isoformat(), "valores":[],"actividad_min":0, "hidratacion_ml":0, "comidas":[]}
        
    for r in leer("glucosa"):
        d = r["fecha_hora"].astimezone(zona)
        if d.date() in por_dia:
            por_dia[d.date()]["valores"].append(r["valor"])

    for r in leer("actividad"):
        d = r["fecha_hora"].astimezone(zona)
        if d.date() in por_dia:
            por_dia[d.date()]["actividad_min"] += r["duracion_min"]

    for r in leer("hidratacion"):
        d = r["fecha_hora"].astimezone(zona)
        if d.date() in por_dia:
            por_dia[d.date()]["hidratacion_ml"] += r["ml"]

    for r in leer("alimentacion"):
        d = r["fecha_hora"].astimezone(zona)
        if d.date() in por_dia:
            por_dia[d.date()]["comidas"].append({
                "nombre": r["nombre"],
                "tipo_comida": r["tipo_comida"],
                "hora": d.strftime("%H:%M"),
            })

    salida = []
    for dato in por_dia.values():
        v = dato.pop("valores")
        dato["glucosa"] = {
            "n": len(v),
            "promedio": round(sum(v) / len(v)) if v else None,
            "min": min(v) if v else None,
            "max": max(v) if v else None,
        }
        dato["comidas"].sort(key=lambda c: c["hora"])
        salida.append(dato)

    return {"dias": dias, "zona": tz, "desde": primer_dia.isoformat(),
            "hasta": hoy.isoformat(), "por_dia": salida}
    
@router.get("")
def listar(
    tipo: TipoRegistro,
    desde: Optional[AwareDatetime] = None,
    hasta: Optional[AwareDatetime] = None,
    limite: int = Query(500, ge=1, le=1000),
    uid: str = Depends(get_uid),
):
    if desde and hasta and desde > hasta:
        raise HTTPException(status_code=400, detail="'desde' no puede ser posterior a 'hasta'.")

    consulta = _coleccion(uid, tipo.value)
    if desde:
        consulta = consulta.where(filter=FieldFilter("fecha_hora", ">=", desde))
    if hasta:
        consulta = consulta.where(filter=FieldFilter("fecha_hora", "<=", hasta))
    consulta = consulta.order_by("fecha_hora", direction=firestore.Query.DESCENDING).limit(limite)

    return [{"id": d.id, **d.to_dict()} for d in consulta.stream()]

@router.delete("/{tipo}/{registro_id}", status_code=204)
def borrar_registro(
    tipo: TipoRegistro,
    registro_id: str,
    uid: str = Depends(get_uid),
):
    ref = _coleccion(uid, tipo.value).document(registro_id)
    if not ref.get().exists:
        raise HTTPException(status_code=404, detail="Registro no encontrado.")
    ref.delete()