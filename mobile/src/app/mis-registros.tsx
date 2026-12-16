import { useCallback, useEffect, useState } from 'react';
import { View, Text, FlatList, Pressable, Alert, ActivityIndicator } from 'react-native';
import { listarRegistros, borrarRegistro, TipoRegistro } from '../api';

const TIPOS: { clave: TipoRegistro; nombre: string }[] = [
  { clave: 'glucosa', nombre: 'Glucosa' },
  { clave: 'alimentacion', nombre: 'Comida' },
  { clave: 'actividad', nombre: 'Actividad' },
  { clave: 'hidratacion', nombre: 'Agua' },
];

const resumen = (tipo: TipoRegistro, r: any) => {
  switch (tipo) {
    case 'glucosa': return `${r.valor} mg/dL · ${r.momento}`;
    case 'alimentacion': return `${r.tipo_comida} · ${r.nombre}`;
    case 'actividad': return `${r.tipo} · ${r.duracion_min} min`;
    case 'hidratacion': return `${r.ml} ml`;
  }
};

export default function MisRegistros() {
  const [tipo, setTipo] = useState<TipoRegistro>('glucosa');
  const [items, setItems] = useState<any[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let activo = true;
    setCargando(true);
    setError(null);
    listarRegistros(tipo)
      .then(r => activo && setItems(r))
      .catch(e => activo && setError(e.message ?? 'No se pudo cargar'))
      .finally(() => activo && setCargando(false));
    return () => { activo = false; };
  }, [tipo]);

  const confirmarBorrado = useCallback((id: string) => {
    Alert.alert('Borrar registro', 'Esta acción no se puede deshacer.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Borrar', style: 'destructive',
        onPress: async () => {
          try {
            await borrarRegistro(tipo, id);
            setItems(prev => prev.filter(x => x.id !== id));
          } catch (e: any) {
            Alert.alert('No se pudo borrar', e.message ?? 'Intenta de nuevo.');
          }
        },
      },
    ]);
  }, [tipo]);

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {TIPOS.map(t => (
          <Pressable key={t.clave} onPress={() => setTipo(t.clave)}
            style={{ paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20,
                     backgroundColor: tipo === t.clave ? '#2563eb' : '#e5e7eb' }}>
            <Text style={{ color: tipo === t.clave ? '#fff' : '#111' }}>{t.nombre}</Text>
          </Pressable>
        ))}
      </View>

      {cargando && <ActivityIndicator size="large" />}
      {error && <Text style={{ color: 'crimson' }}>{error}</Text>}
      {!cargando && !error && items.length === 0 && <Text>No hay registros de este tipo.</Text>}

      <FlatList
        data={items}
        keyExtractor={r => r.id}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center',
                         paddingVertical: 10, borderBottomWidth: 1, borderColor: '#e5e7eb' }}>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '600' }}>{resumen(tipo, item)}</Text>
              <Text style={{ color: '#6b7280' }}>
                {new Date(item.fecha_hora).toLocaleString('es-MX')}
              </Text>
            </View>
            <Pressable onPress={() => confirmarBorrado(item.id)}>
              <Text style={{ color: 'crimson' }}>Borrar</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}