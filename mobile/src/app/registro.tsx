import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { r } from '../../src/estilosRegistros';
import { FormGlucosa, FormAlimentacion, FormActividad, FormHidratacion } from '../../src/formularios';

const PESTANAS = [
  { id: 'glucosa', titulo: 'Glucosa' },
  { id: 'alimentacion', titulo: 'Alimentación' },
  { id: 'actividad', titulo: 'Actividad' },
  { id: 'hidratacion', titulo: 'Hidratación' },
];

export default function Registro() {
  const { tipo } = useLocalSearchParams<{ tipo?: string }>();
  const [activa, setActiva] = useState(PESTANAS.some((p) => p.id === tipo) ? (tipo as string) : 'glucosa');

  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={r.pestanas}>
        {PESTANAS.map((p) => (
          <TouchableOpacity key={p.id} style={[r.pestana, activa === p.id && r.pestanaActiva]}
            onPress={() => setActiva(p.id)}>
            <Text style={[r.pestanaTexto, activa === p.id && r.pestanaTextoActiva]}>{p.titulo}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <ScrollView contentContainerStyle={r.contenido} keyboardShouldPersistTaps="handled">
        {activa === 'glucosa' && <FormGlucosa />}
        {activa === 'alimentacion' && <FormAlimentacion />}
        {activa === 'actividad' && <FormActividad />}
        {activa === 'hidratacion' && <FormHidratacion />}
      </ScrollView>
    </View>
  );
}