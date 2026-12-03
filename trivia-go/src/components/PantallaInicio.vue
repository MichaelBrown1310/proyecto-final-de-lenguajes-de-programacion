<script setup>
import { onMounted, ref, watch } from 'vue'
import { validarAlias } from '../models/Partida.js'
import TablaClasificacion from './TablaClasificacion.vue'

const props = defineProps({
  aliasInicial: {
    type: String,
    default: '',
  },
  top5: {
    type: Array,
    default: () => [],
  },
  cargando: {
    type: Boolean,
    default: false,
  },
  errorCarga: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['iniciar'])

const aliasTexto = ref(props.aliasInicial)
const errorAlias = ref('')
const inputAlias = ref(null)

onMounted(() => {
  inputAlias.value?.focus()
})

watch(
  () => props.aliasInicial,
  (nuevoAlias) => {
    aliasTexto.value = nuevoAlias
  },
)

function manejarInicio() {
  const resultado = validarAlias(aliasTexto.value)
  if (!resultado.valido) {
    errorAlias.value = resultado.error
    inputAlias.value?.focus()
    return
  }

  errorAlias.value = ''
  emit('iniciar', resultado.alias)
}
</script>

<template>
  <section class="inicio">
    <div class="tarjeta bloque">
      <div class="encabezado">
        <img src="/TRIVIA-GO.png" alt="TRIVIA GO" class="logo" />
        <div>
          <h1 class="titulo">TRIVIA GO</h1>
          <p class="subtitulo">10 preguntas de cultura general</p>
        </div>
      </div>

      <form class="formulario" @submit.prevent="manejarInicio">
        <label for="alias-input" class="etiqueta">Alias</label>
        <input
          id="alias-input"
          ref="inputAlias"
          v-model="aliasTexto"
          type="text"
          class="campo-texto"
          placeholder="Tu alias"
          autocomplete="off"
          :aria-invalid="Boolean(errorAlias)"
        />

        <p v-if="errorAlias" class="aviso aviso-error" role="alert">
          {{ errorAlias }}
        </p>

        <button type="submit" class="btn btn-primario">Iniciar partida</button>
      </form>
    </div>

    <div class="tarjeta bloque">
      <h2 class="subtitulo-bloque">Clasificacion</h2>
      <TablaClasificacion :partidas="top5" :cargando="cargando" :error="errorCarga" />
    </div>
  </section>
</template>

<style scoped>
.inicio {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bloque {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.encabezado {
  display: flex;
  align-items: center;
  gap: 14px;
}

.logo {
  max-height: 72px;
  width: auto;
  display: block;
}

.titulo {
  font-size: 1.5rem;
  line-height: 1.2;
}

.subtitulo {
  color: var(--muted);
  font-size: 0.95rem;
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.etiqueta {
  font-weight: 600;
  font-size: 0.95rem;
}

.subtitulo-bloque {
  font-size: 1.15rem;
}
</style>
