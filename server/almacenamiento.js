import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const RUTA_RESULTADOS = path.resolve(__dirname, 'data', 'resultados.json')

export async function leerResultados(rutaArchivo = RUTA_RESULTADOS) {
  let contenido = ''

  try {
    contenido = await readFile(rutaArchivo, 'utf8')
  } catch (error) {
    if (error.code === 'ENOENT') {
      return []
    }
    throw new Error('No se pudo leer el historial de resultados.')
  }

  let datos
  try {
    datos = JSON.parse(contenido)
  } catch {
    throw new Error('El archivo de resultados tiene un formato invalido.')
  }

  if (!Array.isArray(datos)) {
    throw new Error('El archivo de resultados tiene un formato invalido.')
  }

  return datos
}

function validarDatosPartida(datosPartida) {
  if (!datosPartida || typeof datosPartida !== 'object') {
    return null
  }

  const alias = typeof datosPartida.alias === 'string' ? datosPartida.alias.trim() : ''
  const aciertos = datosPartida.aciertos
  const puntaje = datosPartida.puntaje

  const aliasValido = alias.length >= 2 && alias.length <= 20
  const aciertosValidos = Number.isInteger(aciertos) && aciertos >= 0 && aciertos <= 10
  const puntajeValido = Number.isInteger(puntaje) && puntaje >= 0 && puntaje <= 100

  if (!aliasValido || !aciertosValidos || !puntajeValido) {
    return null
  }

  return { alias, aciertos, puntaje }
}

export async function guardarResultado(datosPartida, rutaArchivo = RUTA_RESULTADOS) {
  const validados = validarDatosPartida(datosPartida)
  if (!validados) {
    const error = new Error('Los datos de la partida no son validos.')
    error.codigo = 'DATOS_INVALIDOS'
    throw error
  }

  const resultados = await leerResultados(rutaArchivo)
  const numero =
    resultados.length > 0
      ? Math.max(...resultados.map((item) => Number(item.numero) || 0)) + 1
      : 1

  const registro = {
    numero,
    alias: validados.alias,
    aciertos: validados.aciertos,
    puntaje: validados.puntaje,
  }

  const actualizados = [...resultados, registro]

  try {
    await mkdir(path.dirname(rutaArchivo), { recursive: true })
    await writeFile(rutaArchivo, JSON.stringify(actualizados, null, 2), 'utf8')
  } catch {
    throw new Error('No se pudo guardar el resultado de la partida.')
  }

  return { registro, resultados: actualizados }
}
