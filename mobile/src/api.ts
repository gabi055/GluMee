import { auth } from './firebase';

const BASE = process.env.EXPO_PUBLIC_API_URL;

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

  let res: Response;
  try {
    res = await fetch(`${BASE}${ruta}`, {
      ...opciones,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...(opciones.headers || {}),
      },
    });
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor.');
  }

  if (!res.ok) {
    const cuerpo = await res.json().catch(() => null);
    const d = cuerpo?.detail;
    const detalle = typeof d === 'string'? d: Array.isArray(d) && d[0]?.msg? String(d[0].msg).replace(/^Value error, /, ''): 'Error del servidor.';    throw new ApiError(res.status, detalle);
  }
  return res.json();
}