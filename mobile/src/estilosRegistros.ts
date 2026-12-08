import { StyleSheet } from 'react-native';

export const r = StyleSheet.create({
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { borderWidth: 1, borderColor: '#ccc', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14 },
  chipActivo: { backgroundColor: '#2f7d6d', borderColor: '#2f7d6d' },
  chipTexto: { color: '#333' },
  chipTextoActivo: { color: '#fff', fontWeight: '600' },
  etiqueta: { fontSize: 14, fontWeight: '600', marginBottom: 6, color: '#333' },
  tarjetas: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tarjeta: { width: '47%', borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 20, alignItems: 'center', gap: 8 },
  tarjetaTexto: { fontSize: 16, fontWeight: '600' },
  pestanas: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#ddd' },
  pestana: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  pestanaActiva: { borderBottomWidth: 3, borderBottomColor: '#2f7d6d' },
  pestanaTexto: { fontSize: 12, color: '#666' },
  pestanaTextoActiva: { color: '#2f7d6d', fontWeight: '700' },
  contenido: { padding: 20 },
  filaFecha: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  botonFecha: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, alignItems: 'center' },
  botonGrande: { backgroundColor: '#2f7d6d', padding: 20, borderRadius: 12, alignItems: 'center', marginBottom: 12 },
  botonGrandeTexto: { color: '#fff', fontSize: 20, fontWeight: '700' },
});