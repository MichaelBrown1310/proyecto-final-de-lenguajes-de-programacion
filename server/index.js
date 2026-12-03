import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { leerResultados, guardarResultado } from './almacenamiento.js'
import { obtenerTop5 } from '../trivia-go/src/services/clasificacion.js'

export const app = express()

app.use(express.json())

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204)
  }
  next()
})

app.get('/api/resultados', async (req, res) => {
  try {
    const resultados = await leerResultados()
    res.status(200).json({
      resultados,
      top5: obtenerTop5(resultados),
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.post('/api/resultados', async (req, res) => {
  try {
    const { alias, aciertos, puntaje } = req.body || {}
    const { registro, resultados } = await guardarResultado({ alias, aciertos, puntaje })
    res.status(201).json({
      registro,
      top5: obtenerTop5(resultados),
    })
  } catch (error) {
    const estado = error.codigo === 'DATOS_INVALIDOS' ? 400 : 500
    res.status(estado).json({ error: error.message })
  }
})

const rutaActual = fileURLToPath(import.meta.url).toLowerCase()
const rutaEjecucion = process.argv[1] ? path.resolve(process.argv[1]).toLowerCase() : ''

if (rutaEjecucion === rutaActual) {
  const PORT = process.env.PORT || 3001
  app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`)
  })
}
