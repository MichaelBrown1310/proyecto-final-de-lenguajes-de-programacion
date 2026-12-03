import Pregunta from '../models/Pregunta.js'

export const DATOS_PREGUNTAS = [
  {
    id: 1,
    categoria: 'Cultura general',
    dificultad: 'Basica',
    enunciado: '¿Cuál es el océano más grande del planeta?',
    opciones: ['Atlántico', 'Índico', 'Pacífico', 'Ártico'],
    respuestaCorrecta: 'Pacífico',
  },
  {
    id: 2,
    categoria: 'Cultura general',
    dificultad: 'Basica',
    enunciado: '¿Cuántos huesos tiene aproximadamente el cuerpo humano adulto?',
    opciones: ['186', '206', '226', '256'],
    respuestaCorrecta: '206',
  },
  {
    id: 3,
    categoria: 'Cultura general',
    dificultad: 'Basica',
    enunciado: '¿Qué planeta es conocido como el planeta rojo?',
    opciones: ['Venus', 'Júpiter', 'Marte', 'Saturno'],
    respuestaCorrecta: 'Marte',
  },
  {
    id: 4,
    categoria: 'Cultura general',
    dificultad: 'Basica',
    enunciado: '¿En qué país se originaron los Juegos Olímpicos antiguos?',
    opciones: ['Italia', 'Egipto', 'Grecia', 'Turquía'],
    respuestaCorrecta: 'Grecia',
  },
  {
    id: 5,
    categoria: 'Cultura general',
    dificultad: 'Media',
    enunciado: '¿Cuál es el símbolo químico del oro?',
    opciones: ['Ag', 'Au', 'Or', 'Fe'],
    respuestaCorrecta: 'Au',
  },
  {
    id: 6,
    categoria: 'Cultura general',
    dificultad: 'Basica',
    enunciado: '¿Cuál es el río más largo de América del Sur?',
    opciones: ['Orinoco', 'Paraná', 'Magdalena', 'Amazonas'],
    respuestaCorrecta: 'Amazonas',
  },
  {
    id: 7,
    categoria: 'Cultura general',
    dificultad: 'Media',
    enunciado: '¿Qué instrumento mide la presión atmosférica?',
    opciones: ['Barómetro', 'Termómetro', 'Higrómetro', 'Anemómetro'],
    respuestaCorrecta: 'Barómetro',
  },
  {
    id: 8,
    categoria: 'Cultura general',
    dificultad: 'Media',
    enunciado: '¿Cuántos minutos tiene un día completo?',
    opciones: ['1200', '1440', '1600', '2400'],
    respuestaCorrecta: '1440',
  },
  {
    id: 9,
    categoria: 'Cultura general',
    dificultad: 'Basica',
    enunciado: '¿Cuál es el idioma oficial de Brasil?',
    opciones: ['Español', 'Francés', 'Portugués', 'Italiano'],
    respuestaCorrecta: 'Portugués',
  },
  {
    id: 10,
    categoria: 'Cultura general',
    dificultad: 'Media',
    enunciado: '¿Qué gas absorben principalmente las plantas para hacer la fotosíntesis?',
    opciones: ['Oxígeno', 'Nitrógeno', 'Hidrógeno', 'Dióxido de carbono'],
    respuestaCorrecta: 'Dióxido de carbono',
  },
]

// Devuelve copias limpias de las preguntas para cada partida
export function obtenerPreguntas() {
  return DATOS_PREGUNTAS.map((dato) => new Pregunta(dato))
}
