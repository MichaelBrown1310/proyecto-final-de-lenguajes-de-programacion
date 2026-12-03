// Ordena las partidas de mayor puntaje a menor y desempata por numero consecutivo
export function ordenarResultados(resultados) {
  if (!Array.isArray(resultados)) {
    return []
  }

  return [...resultados].sort((a, b) => b.puntaje - a.puntaje || a.numero - b.numero)
}

export function obtenerTop5(resultados) {
  return ordenarResultados(resultados).slice(0, 5)
}
