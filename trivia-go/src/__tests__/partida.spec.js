import { describe, expect, it } from 'vitest'
import { Partida, validarAlias } from '../models/Partida.js'
import { obtenerPreguntas } from '../data/preguntas.js'
import { obtenerTop5 } from '../services/clasificacion.js'

describe('Logica de partida y clasificacion', () => {
  it('U1: una respuesta correcta aumenta los aciertos en uno y el puntaje en 10', () => {
    const partida = new Partida({ alias: 'Luna', preguntas: obtenerPreguntas() })
    const actual = partida.obtenerPreguntaActual()

    const resultado = partida.responderActual(actual.respuestaCorrecta)

    expect(resultado.correcta).toBe(true)
    expect(partida.respuestasCorrectas).toBe(1)
    expect(partida.errores).toBe(0)
    expect(partida.puntuacion).toBe(10)
  })

  it('U2: una respuesta incorrecta no aumenta aciertos ni puntaje', () => {
    const partida = new Partida({ alias: 'Luna', preguntas: obtenerPreguntas() })
    const actual = partida.obtenerPreguntaActual()
    const opcionIncorrecta = actual.opciones.find((opcion) => opcion !== actual.respuestaCorrecta)

    const resultado = partida.responderActual(opcionIncorrecta)

    expect(resultado.correcta).toBe(false)
    expect(partida.respuestasCorrectas).toBe(0)
    expect(partida.errores).toBe(1)
    expect(partida.puntuacion).toBe(0)
  })

  it('U3: registrar dos veces la misma respuesta correcta mantiene un acierto y 10 puntos', () => {
    const partida = new Partida({ alias: 'Luna', preguntas: obtenerPreguntas() })
    const actual = partida.obtenerPreguntaActual()

    const primero = partida.responderActual(actual.respuestaCorrecta)
    const segundo = partida.responderActual(actual.respuestaCorrecta)

    expect(primero.duplicada).toBe(false)
    expect(segundo.duplicada).toBe(true)
    expect(partida.respuestasCorrectas).toBe(1)
    expect(partida.puntuacion).toBe(10)
  })

  it('una partida completa sin aciertos termina con 0 puntos', () => {
    const partida = new Partida({ alias: 'Luna', preguntas: obtenerPreguntas() })

    for (let i = 0; i < partida.preguntas.length; i += 1) {
      const actual = partida.obtenerPreguntaActual()
      const opcionIncorrecta = actual.opciones.find((opcion) => opcion !== actual.respuestaCorrecta)
      partida.responderActual(opcionIncorrecta)
      partida.avanzar()
    }

    const resumen = partida.obtenerResumen()

    expect(partida.estaTerminada()).toBe(true)
    expect(resumen.aciertos).toBe(0)
    expect(resumen.errores).toBe(10)
    expect(resumen.puntaje).toBe(0)
  })

  it('una partida completa con todos los aciertos termina con 100 puntos', () => {
    const partida = new Partida({ alias: 'Luna', preguntas: obtenerPreguntas() })

    for (let i = 0; i < partida.preguntas.length; i += 1) {
      const actual = partida.obtenerPreguntaActual()
      partida.responderActual(actual.respuestaCorrecta)
      partida.avanzar()
    }

    const resumen = partida.obtenerResumen()

    expect(partida.estaTerminada()).toBe(true)
    expect(resumen.aciertos).toBe(10)
    expect(resumen.errores).toBe(0)
    expect(resumen.puntaje).toBe(100)
  })

  it('validarAlias rechaza espacios vacios y limpia espacios al inicio y al final', () => {
    expect(validarAlias('   ').valido).toBe(false)
    expect(validarAlias('a').valido).toBe(false)
    expect(validarAlias(' Luna ')).toEqual({
      valido: true,
      alias: 'Luna',
      error: '',
    })
  })

  it('obtenerTop5 devuelve cinco partidas ordenadas y desempata por orden de registro', () => {
    const registros = [
      { numero: 1, alias: 'Ana', aciertos: 5, puntaje: 50 },
      { numero: 2, alias: 'Beto', aciertos: 9, puntaje: 90 },
      { numero: 3, alias: 'Cami', aciertos: 9, puntaje: 90 },
      { numero: 4, alias: 'Dani', aciertos: 2, puntaje: 20 },
      { numero: 5, alias: 'Eli', aciertos: 8, puntaje: 80 },
      { numero: 6, alias: 'Fer', aciertos: 10, puntaje: 100 },
    ]

    const top5 = obtenerTop5(registros)

    expect(top5).toHaveLength(5)
    expect(top5.map((item) => [item.numero, item.puntaje])).toEqual([
      [6, 100],
      [2, 90],
      [3, 90],
      [5, 80],
      [1, 50],
    ])
  })
})
