import { View, Text, ScrollView } from 'react-native';
import { LineChart, BarChart } from 'react-native-gifted-charts';

export default function PruebaGraficas() {
  const glucosa = [
    { value: 98, label: 'L' }, { value: 112, label: 'M' },
    { value: 135, label: 'X' }, { value: 102, label: 'J' },
    { value: 120, label: 'V' }, { value: 95, label: 'S' },
    { value: 105, label: 'D' },
  ];
  const actividad = [
    { value: 30, label: 'L' }, { value: 0, label: 'M' },
    { value: 45, label: 'X' }, { value: 20, label: 'J' },
    { value: 60, label: 'V' }, { value: 0, label: 'S' },
    { value: 35, label: 'D' },
  ];
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '600' }}>Glucosa (mg/dL)</Text>
      <LineChart data={glucosa} height={200} spacing={40} curved />
      <Text style={{ fontSize: 18, fontWeight: '600', marginTop: 24 }}>Actividad (min)</Text>
      <BarChart data={actividad} height={200} barWidth={22} spacing={20} />
    </ScrollView>
  );
}