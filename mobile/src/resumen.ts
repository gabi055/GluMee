export type DiaResumen = {
  fecha: string; // "2026-12-03"
  glucosa: { n: number; promedio: number | null; min: number | null; max: number | null };
  actividad_min: number;
  hidratacion_ml: number;
  comidas: { nombre: string; tipo_comida: string; hora: string }[];
};

export type Resumen = {
  dias: 7 | 14 | 30;
  zona: string;
  desde: string;
  hasta: string;
  por_dia: DiaResumen[];
};

const etiqueta = (fecha: string, i: number, total: number) => {
  const paso = total <= 7 ? 1 : total <= 14 ? 2 : 5;
  return i % paso === 0 ? fecha.slice(8) : '';
};

// Solo días con glucosa: un día vacío no debe dibujarse como 0 mg/dL
export const datosGlucosa = (dias: DiaResumen[]) =>
  dias
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => d.glucosa.promedio !== null)
    .map(({ d, i }) => ({
      value: d.glucosa.promedio as number,
      label: etiqueta(d.fecha, i, dias.length),
    }));

export const datosActividad = (dias: DiaResumen[]) =>
  dias.map((d, i) => ({
    value: d.actividad_min,
    label: etiqueta(d.fecha, i, dias.length),
  }));