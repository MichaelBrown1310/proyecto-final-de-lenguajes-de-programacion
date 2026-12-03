<script setup>
import { computed, onMounted, ref } from 'vue'
import { Partida } from '../models/Partida.js'
import { obtenerPreguntas } from '../data/preguntas.js'
import { obtenerClasificacion } from '../services/resultadosApi.js'
import PantallaInicio from '../components/PantallaInicio.vue'
import PantallaPregunta from '../components/PantallaPregunta.vue'

const estado = ref('inicio')
const partidaActual = ref(null)
const resultadoActual = ref(null)
const ultimoAlias = ref('')
const top5 = ref([])
const cargandoClasificacion = ref(true)
const errorClasificacion = ref('')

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

function iniciarPartida(alias) {
  ultimoAlias.value = alias
  resultadoActual.value = null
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
  }
}

function volverAlInicio() {
  estado.value = 'inicio'
  partidaActual.value = null
  resultadoActual.value = null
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

    <section v-else-if="estado === 'resultado' && resumenActual" class="tarjeta provisional">
      <h2>Resultado de {{ resumenActual.alias }}</h2>
      <p>Aciertos: {{ resumenActual.aciertos }}</p>
      <p>Errores: {{ resumenActual.errores }}</p>
      <p>Puntaje: {{ resumenActual.puntaje }} de 100</p>
      <button type="button" class="btn btn-secundario" @click="volverAlInicio">
        Volver al inicio
      </button>
    </section>
  </main>
</template>

<style scoped>
.provisional {
  display: flex;
  flex-direction: column;
  gap: 12px;
  align-items: flex-start;
}
</style>
