import { useState } from 'react';
import { api } from './api';

export function useEnvio(ruta: string) {
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [cargando, setCargando] = useState(false);

  function fallar(mensaje: string) {
    setOk('');
    setError(mensaje);
  }

  async function enviar(cuerpo: object): Promise<boolean> {
    setError('');
    setOk('');
    setCargando(true);
    try {
      await api(ruta, { method: 'POST', body: JSON.stringify(cuerpo) });
      setOk('Registro guardado ✓');
      return true;
    } catch (err: any) {
      setError(err.message);
      return false;
    } finally {
      setCargando(false);
    }
  }

  return { enviar, fallar, error, ok, cargando };
}