import { useCallback, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Pressable } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { LineChart, BarChart } from 'react-native-gifted-charts';
import { obtenerResumen } from '../../api';
import { Resumen, datosGlucosa, datosActividad } from '../../resumen';

const OPCIONES: (7 | 14 | 30)[] = [7, 14, 30];

export default function Reportes() {
  const router = useRouter();
  const [dias, setDias] = useState<7 | 14 | 30>(7);
  const [datos, setDatos] = useState<Resumen | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      let activo = true;
      setCargando(true);
      setError(null);
      obtenerResumen(dias)
        .then(r => activo && setDatos(r))
        .catch(e => activo && setError(e.message ?? 'No se pudo cargar'))
        .finally(() => activo && setCargando(false));
      return () => { activo = false; };
    }, [dias])
  );

  const hayDatos = datos?.por_dia.some(
    d => d.glucosa.n > 0 || d.actividad_min > 0 || d.hidratacion_ml > 0 || d.comidas.length > 0
  );

  return (
    <ScrollView contentContainerStyle={{ paddingTop: 60, paddingLeft: 15, paddingBottom: 40 }}>
      {/* Selector */}
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
        {OPCIONES.map(o => (
          <Pressable key={o} onPress={() => setDias(o)}
            style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20,
                     backgroundColor: dias === o ? '#2563eb' : '#e5e7eb' }}>
            <Text style={{ color: dias === o ? '#fff' : '#111' }}>{o} días</Text>
          </Pressable>
        ))}
      </View>

      {cargando && <ActivityIndicator size="large" />}
      {error && <Text style={{ color: 'crimson' }}>{error}</Text>}
      {!cargando && !error && datos && !hayDatos && (
        <Text>Aún no tienes registros en este periodo.</Text>
      )}

      {!cargando && !error && datos && hayDatos && (
        <>
          <Text style={{ fontSize: 18, fontWeight: '600' }}>Glucosa promedio (mg/dL)</Text>
          <LineChart data={datosGlucosa(datos.por_dia)} height={200}
                     spacing={dias === 7 ? 40 : 20} curved />

          <Text style={{ fontSize: 18, fontWeight: '600', marginTop: 24 }}>Actividad (min)</Text>
          <BarChart data={datosActividad(datos.por_dia)} height={200}
                    barWidth={dias === 7 ? 22 : 10} spacing={dias === 7 ? 20 : 10} />

          <Text style={{ fontSize: 18, fontWeight: '600', marginTop: 24 }}>Hidratación</Text>
          {datos.por_dia.slice().reverse().map(d => (
            <Text key={d.fecha}>{d.fecha}: {d.hidratacion_ml} ml</Text>
          ))}

          <Text style={{ fontSize: 18, fontWeight: '600', marginTop: 24 }}>Comidas</Text>
          {datos.por_dia.slice().reverse().filter(d => d.comidas.length > 0).map(d => (
            <View key={d.fecha} style={{ marginTop: 8 }}>
              <Text style={{ fontWeight: '600' }}>{d.fecha}</Text>
              {d.comidas.map((c, i) => (
                <Text key={i}>{c.hora} · {c.tipo_comida} · {c.nombre}</Text>
              ))}
            </View>
          ))}
        </>
      )}

      <Pressable onPress={() => router.push('../mis-registros')}
        style={{ marginTop: 32, marginRight: 15, padding: 14, borderRadius: 12,
                 backgroundColor: '#e5e7eb', alignItems: 'center' }}>
        <Text style={{ fontWeight: '600' }}>Mis registros (editar o borrar)</Text>
      </Pressable>
    </ScrollView>
  );
}