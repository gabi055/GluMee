export const MOMENTOS = [
  { valor: 'ayunas', etiqueta: 'Ayunas' },
  { valor: 'antes_de_comer', etiqueta: 'Antes de comer' },
  { valor: 'despues_de_comer', etiqueta: 'Después de comer' },
  { valor: 'antes_de_dormir', etiqueta: 'Antes de dormir' },
  { valor: 'otro', etiqueta: 'Otro' },
] as const;

export const TIPOS_COMIDA = [
  { valor: 'desayuno', etiqueta: 'Desayuno' },
  { valor: 'comida', etiqueta: 'Comida' },
  { valor: 'cena', etiqueta: 'Cena' },
  { valor: 'colacion', etiqueta: 'Colación' },
] as const;

export const TIPOS_ACTIVIDAD = [
  { valor: 'fuerza', etiqueta: 'Fuerza' },
  { valor: 'cardio', etiqueta: 'Cardio' },
  { valor: 'otro', etiqueta: 'Otro' },
] as const;

export const BOTONES_ML = [250, 500, 1000];

export const CONDICIONES = [
  { valor: 'tipo_1', etiqueta: 'Diabetes tipo 1' },
  { valor: 'tipo_2', etiqueta: 'Diabetes tipo 2' },
  { valor: 'prediabetes', etiqueta: 'Prediabetes' },
  { valor: 'prevencion', etiqueta: 'Prevención' },
] as const;

export const FAMILIARES = [
  { valor: 'padre', etiqueta: 'Padre' },
  { valor: 'madre', etiqueta: 'Madre' },
  { valor: 'hermanos', etiqueta: 'Hermanos' },
  { valor: 'abuelos', etiqueta: 'Abuelos' },
  { valor: 'otro', etiqueta: 'Otro' },
] as const;

export const CRITERIOS = [
  { valor: 'carbs_refinados', etiqueta: 'Bajo en carbohidratos refinados' },
  { valor: 'bebidas_azucaradas', etiqueta: 'Evitar bebidas azucaradas' },
  { valor: 'proteina_verduras', etiqueta: 'Preferir proteína magra y verduras' },
  { valor: 'frituras', etiqueta: 'Limitar frituras' },
] as const;