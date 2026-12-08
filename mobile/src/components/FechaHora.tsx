import { View, Text, TouchableOpacity } from 'react-native';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { r } from '../estilosRegistros';

export function FechaHora({ valor, onCambio }: { valor: Date; onCambio: (d: Date) => void }) {
  function elegir(modo: 'date' | 'time') {
    DateTimePickerAndroid.open({
      value: valor,
      mode: modo,
      is24Hour: true,
      maximumDate: modo === 'date' ? new Date() : undefined,
      onChange: (ev, fecha) => {
        if (ev.type !== 'set' || !fecha) return;
        const nueva = new Date(valor);
        if (modo === 'date') nueva.setFullYear(fecha.getFullYear(), fecha.getMonth(), fecha.getDate());
        else nueva.setHours(fecha.getHours(), fecha.getMinutes(), 0, 0);
        onCambio(nueva);
      },
    });
  }

  return (
    <View>
      <Text style={r.etiqueta}>Fecha y hora</Text>
      <View style={r.filaFecha}>
        <TouchableOpacity style={r.botonFecha} onPress={() => elegir('date')}>
          <Text>{valor.toLocaleDateString('es-MX')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={r.botonFecha} onPress={() => elegir('time')}>
          <Text>{valor.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}