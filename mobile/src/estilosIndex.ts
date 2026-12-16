
import { StyleSheet } from 'react-native';

export const i = StyleSheet.create({
  contenedor: {
    flex: 1,
  },

  scroll: {
    paddingHorizontal: 20,
    paddingTop: 80,
    paddingBottom: 20,
  },

  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },

  saludo: {
    fontSize: 21,
    fontWeight: '800',
    color: '#244A8D',
  },

  subtitulo: {
    fontSize: 13,
    color: '#52668C',
    marginTop: 5,
  },

  configuracion: {
    padding: 5,
  },

  mascotaContenedor: {
    height: 100,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginTop: -5,
    marginBottom: 5,
  },

  mascota: {
    width: 155,
    height: 105,
  },

  glucosaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  glucosaIcono: {
    width: 42,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F04B37',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  glucosaInfo: {
    flex: 1,
  },

  glucosaTitulo: {
    color: '#244A8D',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 3,
  },

  glucosaValorFila: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },

  glucosaValor: {
    color: '#244A8D',
    fontSize: 23,
    fontWeight: '900',
  },

  glucosaUnidad: {
    color: '#66758C',
    fontSize: 11,
    marginLeft: 4,
  },

  estado: {
    backgroundColor: '#DDF3DD',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },

  estadoPunto: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: '#399C55',
    marginRight: 4,
  },

  estadoTexto: {
    color: '#39844C',
    fontSize: 9,
    fontWeight: '700',
  },

  tarjetas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 23,
  },

  tarjeta: {
    width: '48%',
    height: 88,
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  tarjetaTexto: {
    color: '#40577F',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 7,
    textAlign: 'center',
  },

  resumenTitulo: {
    color: '#244A8D',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 11,
    marginLeft: 3,
  },

  resumenCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    paddingVertical: 13,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  resumenItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  resumenEtiqueta: {
    color: '#52668C',
    fontSize: 10,
    marginTop: 5,
    marginBottom: 4,
  },

  resumenValor: {
    color: '#244A8D',
    fontSize: 10,
    fontWeight: '800',
  },

  resumenDetalle: {
    color: '#75839A',
    fontSize: 9,
  },

  separador: {
    width: 1,
    height: 55,
    backgroundColor: '#E6E8ED',
  },

  espacioFinal: {
    height: 25,
  },
});
