import { auth } from './firebase';
import type { Resumen } from './resumen';

const BASE = process.env.EXPO_PUBLIC_API_URL;
const TIMEOUT_MS = 30000;

export class ApiError extends Error {
  status: number;
  constructor(status: number, mensaje: string) {
    super(mensaje);
    this.status = status;
  }
}

export async function api<T = any>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  const usuario = auth.currentUser;
  if (!usuario) throw new ApiError(401, 'No hay sesión activa.');

  const token = await usuario.getIdToken(); // Firebase lo renueva solo si expiró

  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), TIMEOUT_MS);

  let res: Response;
  try {
    res = await fetch(`${BASE}${ruta}`, {
      ...opciones,
      signal: controlador.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(opciones.headers || {}),
      },
    });
  } catch (e: any) {
    if (e?.name === 'AbortError') {
      throw new ApiError(0, 'El servidor tardó demasiado en responder.');
    }
    throw new ApiError(0, 'No se pudo conectar con el servidor.');
  } finally {
    clearTimeout(temporizador);
  }

  if (!res.ok) {
    const cuerpo = await res.json().catch(() => null);
    const d = cuerpo?.detail;
    const detalle =
      typeof d === 'string'
        ? d
        : Array.isArray(d) && d[0]?.msg
        ? String(d[0].msg).replace(/^Value error, /, '')
        : 'Error del servidor.';
    throw new ApiError(res.status, detalle);
  }

  if (res.status === 204) return undefined as T; // DELETE no devuelve cuerpo

  return res.json();
}

export async function obtenerResumen(dias: 7 | 14 | 30): Promise<Resumen> {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return await api<Resumen>(
    `/registros/resumen?dias=${dias}&tz=${encodeURIComponent(tz)}`
  );
}

export type TipoRegistro = 'glucosa' | 'alimentacion' | 'actividad' | 'hidratacion';

export async function listarRegistros(tipo: TipoRegistro, limite = 50): Promise<any[]> {
  return await api<any[]>(`/registros?tipo=${tipo}&limite=${limite}`);
}

export async function borrarRegistro(tipo: TipoRegistro, id: string): Promise<void> {
  await api<void>(`/registros/${tipo}/${id}`, { method: 'DELETE' });
}