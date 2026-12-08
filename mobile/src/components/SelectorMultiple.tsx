import { View, Text, TouchableOpacity } from 'react-native';
import { r } from '../estilosRegistros';

type Opcion = { valor: string; etiqueta: string };

export function SelectorMultiple({ opciones, valores, onCambio }: {
  opciones: readonly Opcion[];
  valores: string[];
  onCambio: (v: string[]) => void;
}) {
  function alternar(v: string) {
    onCambio(valores.includes(v) ? valores.filter((x) => x !== v) : [...valores, v]);
  }
  return (
    <View style={r.chips}>
      {opciones.map((o) => {
        const activo = valores.includes(o.valor);
        return (
          <TouchableOpacity key={o.valor} style={[r.chip, activo && r.chipActivo]}
            onPress={() => alternar(o.valor)}>
            <Text style={[r.chipTexto, activo && r.chipTextoActivo]}>{o.etiqueta}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}