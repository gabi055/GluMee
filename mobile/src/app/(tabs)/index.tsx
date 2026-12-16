
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { i } from '../../../src/estilosIndex';

const TARJETAS = [
  {
    id: 'alimentacion',
    titulo: 'Registrar comida',
    icono: 'restaurant-outline',
    color: '#F5A623',
  },
  {
    id: 'hidratacion',
    titulo: 'Registrar agua',
    icono: 'water-outline',
    color: '#63B8E8',
  },
  {
    id: 'actividad',
    titulo: 'Registrar ejercicio',
    icono: 'walk-outline',
    color: '#9B4DE0',
  },
  {
    id: 'glucosa',
    titulo: 'Registrar glucosa',
    icono: 'water',
    color: '#EF4936',
  },
] as const;

export default function Inicio() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../../../assets/images/fondo.png')}
      style={i.contenedor}
      resizeMode="cover"
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={i.scroll}
      >
        {/* ENCABEZADO */}
        <View style={i.encabezado}>
          <View>
            <Text style={i.saludo}>¡Hola, Usuario! ☀️</Text>
            <Text style={i.subtitulo}>
              ¿Cómo te encuentras hoy?
            </Text>
          </View>

          <TouchableOpacity style={i.configuracion}>
            <Ionicons
              name="settings-sharp"
              size={24}
              color="#244A8D"
            />
          </TouchableOpacity>
        </View>

        {/* MASCOTA */}
        <View style={i.mascotaContenedor}>
          <Image
            source={require('../../../assets/images/mascota.png')}
            style={i.mascota}
            resizeMode="contain"
          />
        </View>

        {/* GLUCOSA ACTUAL */}
        <View style={i.glucosaCard}>
          <View style={i.glucosaIcono}>
            <Ionicons name="water" size={30} color="#FFFFFF" />
          </View>

          <View style={i.glucosaInfo}>
            <Text style={i.glucosaTitulo}>Glucosa Actual</Text>

            <View style={i.glucosaValorFila}>
              <Text style={i.glucosaValor}>102</Text>
              <Text style={i.glucosaUnidad}>mg/dL</Text>
            </View>
          </View>

          <View style={i.estado}>
            <View style={i.estadoPunto} />
            <Text style={i.estadoTexto}>En rango</Text>
          </View>
        </View>

        {/* REGISTROS */}
        <View style={i.tarjetas}>
          {TARJETAS.map((t) => (
            <TouchableOpacity
              key={t.id}
              style={i.tarjeta}
              activeOpacity={0.75}
              onPress={() =>
                router.push({
                  pathname: '/registro',
                  params: { tipo: t.id },
                })
              }
            >
              <Ionicons
                name={t.icono as any}
                size={32}
                color={t.color}
              />

              <Text style={i.tarjetaTexto}>
                {t.titulo}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* RESUMEN DEL DÍA */}
        <Text style={i.resumenTitulo}>
          Resumen de hoy
        </Text>

        <View style={i.resumenCard}>
          <View style={i.resumenItem}>
            <Ionicons
              name="restaurant-outline"
              size={21}
              color="#E9A83B"
            />
            <Text style={i.resumenEtiqueta}>Comidas</Text>
            <Text style={i.resumenValor}>3 Comidas</Text>
            <Text style={i.resumenDetalle}>registradas</Text>
          </View>

          <View style={i.separador} />

          <View style={i.resumenItem}>
            <Ionicons
              name="walk-outline"
              size={21}
              color="#9B4DE0"
            />
            <Text style={i.resumenEtiqueta}>Ejercicio</Text>
            <Text style={i.resumenValor}>30 Minutos</Text>
            <Text style={i.resumenDetalle}>hoy</Text>
          </View>

          <View style={i.separador} />

          <View style={i.resumenItem}>
            <Ionicons
              name="water-outline"
              size={21}
              color="#63B8E8"
            />
            <Text style={i.resumenEtiqueta}>Agua</Text>
            <Text style={i.resumenValor}>5/8 Vasos</Text>
            <Text style={i.resumenDetalle}>consumidos</Text>
          </View>
        </View>

        <View style={i.espacioFinal} />
      </ScrollView>
    </ImageBackground>
  );
}
