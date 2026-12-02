// Modelo de una pregunta
export class Pregunta {
  constructor({
    id = null,
    categoria = '',
    dificultad = '',
    enunciado = '',
    opciones = [],
    respuestaCorrecta = '',
  } = {}) {
    this.id = id
    this.categoria = categoria
    this.dificultad = dificultad
    this.enunciado = enunciado
    this.opciones = opciones
    this.respuestaCorrecta = respuestaCorrecta
  }

  // Verifica la respuesta elegida
  esCorrecta(respuestaElegida) {
    return respuestaElegida === this.respuestaCorrecta
  }
}

export default Pregunta
