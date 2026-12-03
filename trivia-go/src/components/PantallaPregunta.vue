<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  pregunta: {
    type: Object,
    required: true,
  },
  numeroActual: {
    type: Number,
    required: true,
  },
  totalPreguntas: {
    type: Number,
    required: true,
  },
  alias: {
    type: String,
    required: true,
  },
  puntajeActual: {
    type: Number,
    default: 0,
  },
  resultadoActual: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['confirmar', 'siguiente'])

const opcionSeleccionada = ref('')
const errorSeleccion = ref('')
const botonesOpciones = ref([])
const botonSiguiente = ref(null)

const esUltima = computed(() => props.numeroActual >= props.totalPreguntas)

watch(
  () => props.pregunta.id,
  () => {
    opcionSeleccionada.value = ''
    errorSeleccion.value = ''
    nextTick(() => {
      botonesOpciones.value[0]?.focus()
    })
  },
)

watch(
  () => props.resultadoActual,
  (nuevo) => {
    if (nuevo) {
      nextTick(() => {
        botonSiguiente.value?.focus()
      })
    }
  },
)

function manejarTeclado(evento) {
  if (props.resultadoActual || evento.ctrlKey || evento.altKey || evento.metaKey) {
    return
  }

  if (!['1', '2', '3', '4'].includes(evento.key)) {
    return
  }

  const indice = Number(evento.key) - 1
  const opcion = props.pregunta.opciones[indice]
  if (opcion) {
    seleccionarOpcion(opcion)
    botonesOpciones.value[indice]?.focus()
  }
}

onMounted(() => {
  window.addEventListener('keydown', manejarTeclado)
  botonesOpciones.value[0]?.focus()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', manejarTeclado)
})

function seleccionarOpcion(opcion) {
  if (props.resultadoActual) {
    return
  }

  opcionSeleccionada.value = opcion
  errorSeleccion.value = ''
}

function manejarConfirmar() {
  if (props.resultadoActual) {
    return
  }

  if (!opcionSeleccionada.value) {
    errorSeleccion.value = 'Selecciona una opcion antes de confirmar.'
    return
  }

  errorSeleccion.value = ''
  emit('confirmar', opcionSeleccionada.value)
}

function claseOpcion(opcion) {
  if (!props.resultadoActual) {
    return opcion === opcionSeleccionada.value ? 'opcion-seleccionada' : ''
  }

  if (opcion === props.resultadoActual.respuestaCorrecta) {
    return 'opcion-correcta'
  }

  if (!props.resultadoActual.correcta && opcion === props.resultadoActual.opcionElegida) {
    return 'opcion-incorrecta'
  }

  return ''
}
</script>

<template>
  <section class="tarjeta bloque">
    <div class="barra-avance">
      <span class="avance">Pregunta {{ numeroActual }} de {{ totalPreguntas }}</span>
      <span class="meta-jugador">{{ alias }} - {{ puntajeActual }} pts</span>
    </div>

    <h2 class="enunciado">{{ pregunta.enunciado }}</h2>

    <div class="opciones">
      <button
        v-for="(opcion, indice) in pregunta.opciones"
        :key="opcion"
        ref="botonesOpciones"
        type="button"
        class="opcion"
        :class="claseOpcion(opcion)"
        :disabled="Boolean(resultadoActual)"
        :aria-pressed="opcionSeleccionada === opcion"
        @click="seleccionarOpcion(opcion)"
      >
        {{ indice + 1 }}. {{ opcion }}
      </button>
    </div>

    <p v-if="errorSeleccion" class="aviso aviso-error" role="alert">
      {{ errorSeleccion }}
    </p>

    <p
      v-if="resultadoActual"
      class="aviso"
      :class="resultadoActual.correcta ? 'aviso-ok' : 'aviso-error'"
      role="status"
    >
      {{
        resultadoActual.correcta
          ? 'Correcto. Sumas 10 puntos.'
          : `Incorrecto. La respuesta correcta es: ${resultadoActual.respuestaCorrecta}.`
      }}
    </p>

    <button
      v-if="!resultadoActual"
      type="button"
      class="btn btn-primario"
      @click="manejarConfirmar"
    >
      Confirmar
    </button>
    <button
      v-else
      ref="botonSiguiente"
      type="button"
      class="btn btn-primario"
      @click="emit('siguiente')"
    >
      {{ esUltima ? 'Ver resultado' : 'Siguiente pregunta' }}
    </button>
  </section>
</template>

<style scoped>
.bloque {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.barra-avance {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.95rem;
}

.avance {
  font-weight: 600;
}

.meta-jugador {
  color: var(--muted);
}

.enunciado {
  font-size: 1.2rem;
  line-height: 1.35;
}

.opciones {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.opcion {
  width: 100%;
  text-align: left;
  padding: 12px 14px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background-color: var(--surface);
  color: var(--text);
  font-size: 1rem;
  cursor: pointer;
}

.opcion:hover:not(:disabled) {
  background-color: var(--bg);
}

.opcion:disabled {
  cursor: default;
}

.opcion-seleccionada {
  border-color: var(--primary);
  background-color: #eff6ff;
  font-weight: 600;
}

.opcion-correcta {
  border-color: var(--ok-border);
  background-color: var(--ok-bg);
  color: var(--ok-text);
  font-weight: 600;
}

.opcion-incorrecta {
  border-color: var(--err-border);
  background-color: var(--err-bg);
  color: var(--err-text);
  font-weight: 600;
}
</style>
