<script setup>
import { computed, onMounted, ref } from 'vue'
import { Partida } from '../models/Partida.js'
import { obtenerPreguntas } from '../data/preguntas.js'
import { obtenerClasificacion, registrarPartida } from '../services/resultadosApi.js'
import PantallaInicio from '../components/PantallaInicio.vue'
import PantallaPregunta from '../components/PantallaPregunta.vue'
import PantallaResultado from '../components/PantallaResultado.vue'

const estado = ref('inicio')
const partidaActual = ref(null)
const resultadoActual = ref(null)
const ultimoAlias = ref('')
const top5 = ref([])
const cargandoClasificacion = ref(true)
const errorClasificacion = ref('')
const guardandoPartida = ref(false)
const guardadoOk = ref(false)
const errorGuardado = ref('')

const preguntaActual = computed(() => partidaActual.value?.obtenerPreguntaActual() || null)
const resumenActual = computed(() => partidaActual.value?.obtenerResumen() || null)

async function cargarClasificacion() {
  cargandoClasificacion.value = true
  errorClasificacion.value = ''

  try {
    const datos = await obtenerClasificacion()
    top5.value = datos.top5
  } catch (error) {
    errorClasificacion.value = error.message
  } finally {
    cargandoClasificacion.value = false
  }
}

async function guardarPartidaActual() {
  if (!partidaActual.value || !partidaActual.value.estaTerminada() || partidaActual.value.guardada) {
    return
  }

  // Bloquea envios duplicados mientras se guarda la partida
  partidaActual.value.guardada = true
  guardandoPartida.value = true
  guardadoOk.value = false
  errorGuardado.value = ''

  try {
    const datos = await registrarPartida(partidaActual.value.aRegistroGuardado())
    top5.value = datos.top5
    errorClasificacion.value = ''
    guardadoOk.value = true
  } catch (error) {
    guardadoOk.value = false
    errorGuardado.value = error.message
  } finally {
    guardandoPartida.value = false
  }
}

function iniciarPartida(alias) {
  ultimoAlias.value = alias
  resultadoActual.value = null
  guardandoPartida.value = false
  guardadoOk.value = false
  errorGuardado.value = ''
  partidaActual.value = new Partida({
    alias,
    preguntas: obtenerPreguntas(),
  })
  estado.value = 'juego'
}

function manejarConfirmar(opcionElegida) {
  if (!partidaActual.value || resultadoActual.value) {
    return
  }

  resultadoActual.value = partidaActual.value.responderActual(opcionElegida)
}

function manejarSiguiente() {
  if (!partidaActual.value || !resultadoActual.value) {
    return
  }

  if (partidaActual.value.avanzar()) {
    resultadoActual.value = null
    return
  }

  if (partidaActual.value.estaTerminada()) {
    estado.value = 'resultado'
    guardarPartidaActual()
  }
}

function jugarDeNuevo() {
  iniciarPartida(ultimoAlias.value)
}

function volverAlInicio() {
  estado.value = 'inicio'
  partidaActual.value = null
  resultadoActual.value = null
  guardadoOk.value = false
  errorGuardado.value = ''
  cargarClasificacion()
}

onMounted(() => {
  cargarClasificacion()
})
</script>

<template>
  <main class="contenedor">
    <PantallaInicio
      v-if="estado === 'inicio'"
      :alias-inicial="ultimoAlias"
      :top5="top5"
      :cargando="cargandoClasificacion"
      :error-carga="errorClasificacion"
      @iniciar="iniciarPartida"
    />

    <PantallaPregunta
      v-else-if="estado === 'juego' && partidaActual && preguntaActual"
      :pregunta="preguntaActual"
      :numero-actual="partidaActual.indiceActual + 1"
      :total-preguntas="partidaActual.preguntas.length"
      :alias="partidaActual.alias"
      :puntaje-actual="partidaActual.puntuacion"
      :resultado-actual="resultadoActual"
      @confirmar="manejarConfirmar"
      @siguiente="manejarSiguiente"
    />

    <PantallaResultado
      v-else-if="estado === 'resultado' && resumenActual"
      :resumen="resumenActual"
      :top5="top5"
      :guardando="guardandoPartida"
      :guardado-ok="guardadoOk"
      :error-guardado="errorGuardado"
      :error-clasificacion="errorClasificacion"
      @volver-a-jugar="jugarDeNuevo"
      @cambiar-alias="volverAlInicio"
    />
  </main>
</template>
