import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
//import { Ionicons } from '@expo/vector-icons';
import { e } from '../../../src/estilos';
import { r } from '../../../src/estilosRegistros';

const TARJETAS = [
  { id: 'glucosa', titulo: 'Glucosa', icono: 'pulse' },
  { id: 'alimentacion', titulo: 'Alimentación', icono: 'restaurant' },
  { id: 'actividad', titulo: 'Actividad', icono: 'walk' },
  { id: 'hidratacion', titulo: 'Hidratación', icono: 'water' },
] as const;

export default function Inicio() {
  const router = useRouter();
  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 60 }}>
      <Text style={e.titulo}>Registrar hoy</Text>
      <View style={r.tarjetas}>
        {TARJETAS.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={r.tarjeta}
            onPress={() => router.push({ pathname: '/registro', params: { tipo: t.id } })}
          >
            <Text style={r.tarjetaTexto}>{t.titulo}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}