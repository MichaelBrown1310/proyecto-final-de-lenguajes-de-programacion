// Modelo de una partida
export class Partida {
  constructor({
    alias = '',
    categoria = '',
    fecha = new Date().toISOString(),
    respuestasCorrectas = 0,
    puntuacion = 0,
  } = {}) {
    this.alias = alias
    this.categoria = categoria
    this.fecha = fecha
    this.respuestasCorrectas = respuestasCorrectas
    this.puntuacion = puntuacion
  }

  // Devuelve fecha en formato local
  obtenerFechaFormateada() {
    const fechaObjeto = new Date(this.fecha)

    if (Number.isNaN(fechaObjeto.getTime())) {
      return ''
    }

    return fechaObjeto.toLocaleDateString()
  }
}

export default Partida
