import { useCallback, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { signOut } from 'firebase/auth';
import { auth } from '../../../src/firebase';
import { api, ApiError } from '../../../src/api';
import { e } from '../../../src/estilos';
import { r } from '../../../src/estilosRegistros';
import { Selector } from '../../../src/components/selector';
import { SelectorMultiple } from '../../../src/components/SelectorMultiple';
import { CONDICIONES, FAMILIARES, CRITERIOS } from '../../../src/tipos';

export default function Perfil() {
  const [apodo, setApodo] = useState('');
  const [condicion, setCondicion] = useState<string | null>(null);
  const [familiares, setFamiliares] = useState<string[]>([]);
  const [alergias, setAlergias] = useState('');
  const [criterios, setCriterios] = useState<string[]>([]);
  const [rangoMin, setRangoMin] = useState('');
  const [rangoMax, setRangoMax] = useState('');
  const [metaMl, setMetaMl] = useState('');
  const [error, setError] = useState('');
  const [ok, setOk] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let activo = true;
      (async () => {
        setCargando(true);
        setError('');
        try {
          const p = await api('/perfil');
          if (!activo) return;
          setApodo(p.apodo ?? '');
          setCondicion(p.tipo_condicion ?? null);
          setFamiliares(p.antecedentes_familiares ?? []);
          setAlergias((p.alergias ?? []).join(', '));
          setCriterios(p.criterios_alimentarios ?? []);
          setRangoMin(p.rango_glucosa ? String(p.rango_glucosa.min) : '');
          setRangoMax(p.rango_glucosa ? String(p.rango_glucosa.max) : '');
          setMetaMl(p.meta_ml ? String(p.meta_ml) : '');
        } catch (err: any) {
          // 404 = perfil aún no creado: es normal, se deja el formulario vacío
          if (activo && !(err instanceof ApiError && err.status === 404)) setError(err.message);
        } finally {
          if (activo) setCargando(false);
        }
      })();
      return () => { activo = false; };
    }, [])
  );

  function fallar(m: string) { setOk(''); setError(m); }

  async function guardar() {
    setError(''); setOk('');
    if (!apodo.trim()) return fallar('Escribe un apodo.');
    if (!condicion) return fallar('Elige tu situación.');

    let rango = null;
    if (rangoMin || rangoMax) {
      const mn = Number(rangoMin), mx = Number(rangoMax);
      if (!Number.isInteger(mn) || !Number.isInteger(mx) || mn < 20 || mx > 600 || mn >= mx)
        return fallar('El rango debe tener mínimo y máximo (20 a 600), con el mínimo menor al máximo.');
      rango = { min: mn, max: mx };
    }

    let meta = null;
    if (metaMl) {
      const n = Number(metaMl);
      if (!Number.isInteger(n) || n < 500 || n > 6000) return fallar('La meta de agua debe ser de 500 a 6000 ml.');
      meta = n;
    }

    const listaAlergias = alergias.split(',').map((s) => s.trim()).filter(Boolean);
    if (listaAlergias.length > 10) return fallar('Máximo 10 alergias.');
    if (listaAlergias.some((a) => a.length > 40)) return fallar('Cada alergia debe tener máximo 40 caracteres.');

    setGuardando(true);
    try {
      await api('/perfil', {
        method: 'PUT',
        body: JSON.stringify({
          apodo: apodo.trim(),
          tipo_condicion: condicion,
          antecedentes_familiares: familiares,
          alergias: listaAlergias,
          criterios_alimentarios: criterios,
          rango_glucosa: rango,
          meta_ml: meta,
        }),
      });
      setOk('Perfil guardado ✓');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  if (cargando) {
    return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator size="large" /></View>;
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 60 }} keyboardShouldPersistTaps="handled">
      <Text style={e.titulo}>Mi perfil</Text>

      <Text style={r.etiqueta}>Apodo</Text>
      <TextInput style={e.input} value={apodo} onChangeText={setApodo} maxLength={30} />

      <Text style={r.etiqueta}>Situación</Text>
      <Selector opciones={CONDICIONES} valor={condicion} onCambio={setCondicion} />

      <Text style={r.etiqueta}>Antecedentes familiares de diabetes</Text>
      <SelectorMultiple opciones={FAMILIARES} valores={familiares} onCambio={setFamiliares} />

      <Text style={r.etiqueta}>Alergias e intolerancias (separadas por coma)</Text>
      <TextInput style={e.input} value={alergias} onChangeText={setAlergias} placeholder="Ej. cacahuate, lactosa" />

      <Text style={{ fontSize: 12, color: '#666', marginBottom: 12 }}>
        Se usarán solo como alerta. Un menú no lista todos sus ingredientes: pregunta siempre al mesero.
      </Text>

      <Text style={r.etiqueta}>Criterios alimentarios</Text>
      <SelectorMultiple opciones={CRITERIOS} valores={criterios} onCambio={setCriterios} />

      <Text style={r.etiqueta}>Rango objetivo de glucosa en mg/dL (opcional, el que te indicó tu médico)</Text>
      <View style={r.filaFecha}>
        <TextInput style={[e.input, { flex: 1 }]} placeholder="Mínimo" keyboardType="number-pad"
          value={rangoMin} onChangeText={setRangoMin} />
        <TextInput style={[e.input, { flex: 1 }]} placeholder="Máximo" keyboardType="number-pad"
          value={rangoMax} onChangeText={setRangoMax} />
      </View>

      <Text style={r.etiqueta}>Meta de agua diaria en ml (opcional)</Text>
      <TextInput style={e.input} placeholder="Ej. 2000" keyboardType="number-pad"
        value={metaMl} onChangeText={setMetaMl} />

      {error ? <Text style={e.error}>{error}</Text> : null}
      {ok ? <Text style={e.info}>{ok}</Text> : null}
      <TouchableOpacity style={e.boton} onPress={guardar} disabled={guardando}>
        {guardando ? <ActivityIndicator color="#fff" /> : <Text style={e.botonTexto}>Guardar perfil</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => signOut(auth)}>
        <Text style={[e.enlace, { marginTop: 32 }]}>Cerrar sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}