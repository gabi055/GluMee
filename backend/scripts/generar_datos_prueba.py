"""Genera 30 días de datos de prueba. SOLO PARA DESARROLLO."""
import random
import sys
from datetime import datetime, timedelta, timezone

from app.firebase import db

MARCA = "datos_prueba"  


def ref(uid, col):
    return db.collection("usuarios").document(uid).collection(col)


def borrar(uid):
    for col in ("glucosa", "alimentacion", "actividad", "hidratacion"):
        for d in ref(uid, col).where("marca", "==", MARCA).stream():
            d.reference.delete()
    print("Datos de prueba borrados")


def generar(uid):
    ahora = datetime.now(timezone.utc)
    momentos = ["ayunas", "antes_de_comer", "despues_de_comer", "antes_de_dormir"]
    comidas = [("desayuno", "Huevos con frijoles"), ("comida", "Pollo con verduras"),
               ("cena", "Quesadillas"), ("colacion", "Manzana")]
    for dia in range(30):
        base = (ahora - timedelta(days=dia)).replace(minute=0, second=0, microsecond=0)
        if dia % 6 != 5:
            for h, m in zip((13, 15, 19, 3), momentos):  # horas UTC ≈ 7, 9, 13, 21 en CDMX
                f = base.replace(hour=h)
                if f > ahora:
                    continue
                ref(uid, "glucosa").add({"valor": random.randint(80, 165), "momento": m,
                    "nota": None, "fecha_hora": f, "creado_en": ahora, "marca": MARCA})
        for i, (tipo, nombre) in enumerate(comidas[: random.randint(2, 4)]):
            f = base.replace(hour=14 + i * 3) if i else base.replace(hour=14)
            if f <= ahora:
                ref(uid, "alimentacion").add({"nombre": nombre, "descripcion": None,
                    "tipo_comida": tipo, "fecha_hora": f, "creado_en": ahora, "marca": MARCA})
        if random.random() > 0.3:
            ref(uid, "actividad").add({"tipo": random.choice(["cardio", "fuerza", "otro"]),
                "duracion_min": random.choice([20, 30, 45, 60]),
                "fecha_hora": base.replace(hour=23) if base.replace(hour=23) <= ahora else base,
                "creado_en": ahora, "marca": MARCA})
        for ml in random.choices([250, 500, 1000], k=random.randint(3, 7)):
            f = base.replace(hour=random.randint(13, 23))
            if f <= ahora:
                ref(uid, "hidratacion").add({"ml": ml, "fecha_hora": f,
                    "creado_en": ahora, "marca": MARCA})
    print("Listo: 30 días de datos de prueba")


if __name__ == "__main__":
    uid = sys.argv[1]
    borrar(uid) if "--borrar" in sys.argv else generar(uid)