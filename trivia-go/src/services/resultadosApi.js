const URL_BASE = '/api/resultados'

async function extraerMensajeError(respuesta, mensajePorDefecto) {
  try {
    const cuerpo = await respuesta.json()
    return cuerpo?.error || mensajePorDefecto
  } catch {
    return mensajePorDefecto
  }
}

export async function obtenerClasificacion() {
  let respuesta

  try {
    respuesta = await fetch(URL_BASE)
  } catch {
    throw new Error('No se pudo conectar con el servidor de resultados.')
  }

  if (!respuesta.ok) {
    const mensaje = await extraerMensajeError(respuesta, 'No se pudo cargar la clasificacion.')
    throw new Error(mensaje)
  }

  const datos = await respuesta.json()
  return {
    resultados: datos.resultados || [],
    top5: datos.top5 || [],
  }
}

export async function registrarPartida(datosPartida) {
  let respuesta

  try {
    respuesta = await fetch(URL_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datosPartida),
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor para guardar la partida.')
  }

  if (!respuesta.ok) {
    const mensaje = await extraerMensajeError(
      respuesta,
      'No se pudo guardar el resultado de la partida.',
    )
    throw new Error(mensaje)
  }

  const datos = await respuesta.json()
  return {
    registro: datos.registro,
    top5: datos.top5 || [],
  }
}
