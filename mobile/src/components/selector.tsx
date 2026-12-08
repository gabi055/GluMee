import { View, Text, TouchableOpacity } from 'react-native';
import { r } from '../estilosRegistros';

type Opcion = { valor: string; etiqueta: string };

export function Selector({ opciones, valor, onCambio }: {
  opciones: readonly Opcion[];
  valor: string | null;
  onCambio: (v: string) => void;
}) {
  return (
    <View style={r.chips}>
      {opciones.map((o) => (
        <TouchableOpacity
          key={o.valor}
          style={[r.chip, valor === o.valor && r.chipActivo]}
          onPress={() => onCambio(o.valor)}
        >
          <Text style={[r.chipTexto, valor === o.valor && r.chipTextoActivo]}>{o.etiqueta}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}