import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { e } from './estilos';
import { r } from './estilosRegistros';
import { Selector } from './components/selector';
import { FechaHora } from './components/FechaHora';
import { useEnvio } from './useEnvio';
import { MOMENTOS, TIPOS_COMIDA, TIPOS_ACTIVIDAD, BOTONES_ML } from './tipos';

function Mensajes({ error, ok }: { error: string; ok: string }) {
  return (
    <>
      {error ? <Text style={e.error}>{error}</Text> : null}
      {ok ? <Text style={e.info}>{ok}</Text> : null}
    </>
  );
}

function BotonGuardar({ cargando, onPress }: { cargando: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={e.boton} onPress={onPress} disabled={cargando}>
      {cargando ? <ActivityIndicator color="#fff" /> : <Text style={e.botonTexto}>Guardar</Text>}
    </TouchableOpacity>
  );
}

export function FormGlucosa() {
  const [valor, setValor] = useState('');
  const [momento, setMomento] = useState<string | null>(null);
  const [fecha, setFecha] = useState(new Date());
  const [nota, setNota] = useState('');
  const { enviar, fallar, error, ok, cargando } = useEnvio('/registros/glucosa');

  async function guardar() {
    const n = Number(valor);
    if (!Number.isInteger(n) || n < 20 || n > 600)
      return fallar('La glucosa debe ser un número entero entre 20 y 600 mg/dL.');
    if (!momento) return fallar('Elige el momento de la medición.');
    if (fecha.getTime() > Date.now()) return fallar('La fecha y hora no pueden estar en el futuro.');

    const guardado = await enviar({
      valor: n, momento, fecha_hora: fecha.toISOString(), nota: nota.trim() || null,
    });
    if (guardado) { setValor(''); setNota(''); setMomento(null); setFecha(new Date()); }
  }

  return (
    <View>
      <Text style={r.etiqueta}>Glucosa (mg/dL)</Text>
      <TextInput style={e.input} keyboardType="number-pad" placeholder="Ej. 110"
        value={valor} onChangeText={setValor} />
      <Text style={r.etiqueta}>Momento</Text>
      <Selector opciones={MOMENTOS} valor={momento} onCambio={setMomento} />
      <FechaHora valor={fecha} onCambio={setFecha} />
      <TextInput style={e.input} placeholder="Nota (opcional)" value={nota} onChangeText={setNota} />
      <Mensajes error={error} ok={ok} />
      <BotonGuardar cargando={cargando} onPress={guardar} />
    </View>
  );
}

export function FormAlimentacion() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [tipo, setTipo] = useState<string | null>(null);
  const [fecha, setFecha] = useState(new Date());
  const { enviar, fallar, error, ok, cargando } = useEnvio('/registros/alimentacion');

  async function guardar() {
    if (!nombre.trim()) return fallar('Escribe qué comiste.');
    if (!tipo) return fallar('Elige el tipo de comida.');
    if (fecha.getTime() > Date.now()) return fallar('La fecha y hora no pueden estar en el futuro.');

    const guardado = await enviar({
      nombre: nombre.trim(), descripcion: descripcion.trim() || null,
      tipo_comida: tipo, fecha_hora: fecha.toISOString(),
    });
    if (guardado) { setNombre(''); setDescripcion(''); setTipo(null); setFecha(new Date()); }
  }

  return (
    <View>
      <Text style={r.etiqueta}>Nombre</Text>
      <TextInput style={e.input} placeholder="Ej. Tacos de pollo" value={nombre} onChangeText={setNombre} />
      <TextInput style={e.input} placeholder="Descripción (opcional)" value={descripcion}
        onChangeText={setDescripcion} />
      <Text style={r.etiqueta}>Tipo de comida</Text>
      <Selector opciones={TIPOS_COMIDA} valor={tipo} onCambio={setTipo} />
      <FechaHora valor={fecha} onCambio={setFecha} />
      <Mensajes error={error} ok={ok} />
      <BotonGuardar cargando={cargando} onPress={guardar} />
    </View>
  );
}

export function FormActividad() {
  const [tipo, setTipo] = useState<string | null>(null);
  const [minutos, setMinutos] = useState('');
  const [fecha, setFecha] = useState(new Date());
  const { enviar, fallar, error, ok, cargando } = useEnvio('/registros/actividad');

  async function guardar() {
    const n = Number(minutos);
    if (!tipo) return fallar('Elige el tipo de actividad.');
    if (!Number.isInteger(n) || n < 1 || n > 600) return fallar('La duración debe ser de 1 a 600 minutos.');
    if (fecha.getTime() > Date.now()) return fallar('La fecha y hora no pueden estar en el futuro.');

    const guardado = await enviar({ tipo, duracion_min: n, fecha_hora: fecha.toISOString() });
    if (guardado) { setTipo(null); setMinutos(''); setFecha(new Date()); }
  }

  return (
    <View>
      <Text style={r.etiqueta}>Tipo</Text>
      <Selector opciones={TIPOS_ACTIVIDAD} valor={tipo} onCambio={setTipo} />
      <Text style={r.etiqueta}>Duración (minutos)</Text>
      <TextInput style={e.input} keyboardType="number-pad" placeholder="Ej. 30"
        value={minutos} onChangeText={setMinutos} />
      <FechaHora valor={fecha} onCambio={setFecha} />
      <Mensajes error={error} ok={ok} />
      <BotonGuardar cargando={cargando} onPress={guardar} />
    </View>
  );
}

export function FormHidratacion() {
  const { enviar, error, ok, cargando } = useEnvio('/registros/hidratacion');

  return (
    <View>
      <Text style={r.etiqueta}>¿Cuánta agua tomaste? Cada toque guarda un registro con la hora actual.</Text>
      {BOTONES_ML.map((ml) => (
        <TouchableOpacity key={ml} style={r.botonGrande} disabled={cargando}
          onPress={() => enviar({ ml, fecha_hora: new Date().toISOString() })}>
          <Text style={r.botonGrandeTexto}>+ {ml} ml</Text>
        </TouchableOpacity>
      ))}
      <Mensajes error={error} ok={ok} />
    </View>
  );
}