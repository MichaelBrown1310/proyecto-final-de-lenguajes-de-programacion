export const PUNTOS_POR_ACIERTO = 10

// Valida que el alias tenga entre 2 y 20 caracteres sin contar espacios extremos
export function validarAlias(texto) {
  const limpio = typeof texto === 'string' ? texto.trim() : ''

  if (!limpio) {
    return { valido: false, alias: '', error: 'Escribe un alias para iniciar.' }
  }

  if (limpio.length < 2 || limpio.length > 20) {
    return {
      valido: false,
      alias: limpio,
      error: 'El alias debe tener entre 2 y 20 caracteres.',
    }
  }

  return { valido: true, alias: limpio, error: '' }
}

// Modelo de una partida
export class Partida {
  constructor({
    numero = null,
    alias = '',
    categoria = 'Cultura general',
    fecha = new Date().toISOString(),
    preguntas = [],
    respuestasCorrectas = 0,
    errores = 0,
    puntuacion = 0,
  } = {}) {
    this.numero = numero
    this.alias = alias
    this.categoria = categoria
    this.fecha = fecha
    this.preguntas = preguntas
    this.indiceActual = 0
    this.respuestas = {}
    this.respuestasCorrectas = respuestasCorrectas
    this.errores = errores
    this.puntuacion = puntuacion
    this.guardada = false
  }

  obtenerPreguntaActual() {
    return this.preguntas[this.indiceActual] || null
  }

  estaRespondida(preguntaId) {
    return Object.prototype.hasOwnProperty.call(this.respuestas, preguntaId)
  }

  // Evalua una pregunta una sola vez e ignora intentos repetidos
  responderPregunta(preguntaId, opcionElegida) {
    const pregunta = this.preguntas.find((item) => item.id === preguntaId)
    if (!pregunta) {
      return null
    }

    if (this.estaRespondida(pregunta.id)) {
      return { ...this.respuestas[pregunta.id], duplicada: true }
    }

    const correcta = pregunta.esCorrecta(opcionElegida)
    this.respuestas[pregunta.id] = {
      opcionElegida,
      correcta,
      respuestaCorrecta: pregunta.respuestaCorrecta,
    }
    this.recalcularResultado()

    return { ...this.respuestas[pregunta.id], duplicada: false }
  }

  responderActual(opcionElegida) {
    const pregunta = this.obtenerPreguntaActual()
    if (!pregunta) {
      return null
    }

    return this.responderPregunta(pregunta.id, opcionElegida)
  }

  recalcularResultado() {
    const lista = Object.values(this.respuestas)
    const aciertos = lista.filter((item) => item.correcta).length
    this.respuestasCorrectas = aciertos
    this.errores = lista.length - aciertos
    this.puntuacion = aciertos * PUNTOS_POR_ACIERTO
  }

  avanzar() {
    const actual = this.obtenerPreguntaActual()
    if (!actual || !this.estaRespondida(actual.id)) {
      return false
    }

    if (this.indiceActual < this.preguntas.length - 1) {
      this.indiceActual += 1
      return true
    }

    return false
  }

  estaTerminada() {
    return (
      this.preguntas.length > 0 &&
      Object.keys(this.respuestas).length === this.preguntas.length
    )
  }

  obtenerResumen() {
    return {
      numero: this.numero,
      alias: this.alias,
      aciertos: this.respuestasCorrectas,
      errores: this.errores,
      puntaje: this.puntuacion,
      totalPreguntas: this.preguntas.length,
    }
  }

  aRegistroGuardado() {
    return {
      alias: this.alias,
      aciertos: this.respuestasCorrectas,
      puntaje: this.puntuacion,
    }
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
