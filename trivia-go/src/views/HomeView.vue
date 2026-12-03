<script setup>
import { onMounted, ref } from 'vue'
import { Partida } from '../models/Partida.js'
import { obtenerPreguntas } from '../data/preguntas.js'
import { obtenerClasificacion } from '../services/resultadosApi.js'
import PantallaInicio from '../components/PantallaInicio.vue'

const estado = ref('inicio')
const partidaActual = ref(null)
const ultimoAlias = ref('')
const top5 = ref([])
const cargandoClasificacion = ref(true)
const errorClasificacion = ref('')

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
  partidaActual.value = new Partida({
    alias,
    preguntas: obtenerPreguntas(),
  })
  estado.value = 'juego'
}

function volverAlInicio() {
  estado.value = 'inicio'
  partidaActual.value = null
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

    <section v-else-if="estado === 'juego' && partidaActual" class="tarjeta provisional">
      <p class="provisional-texto">Jugador: {{ partidaActual.alias }}</p>
      <p class="provisional-texto">Pregunta 1 de {{ partidaActual.preguntas.length }}</p>
      <button type="button" class="btn btn-secundario" @click="volverAlInicio">Volver</button>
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

.provisional-texto {
  color: var(--muted);
}
</style>
