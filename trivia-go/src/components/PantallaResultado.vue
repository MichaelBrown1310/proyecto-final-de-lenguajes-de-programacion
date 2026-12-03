<script setup>
import { nextTick, ref, watch } from 'vue'
import TablaClasificacion from './TablaClasificacion.vue'

const props = defineProps({
  resumen: {
    type: Object,
    required: true,
  },
  top5: {
    type: Array,
    default: () => [],
  },
  guardando: {
    type: Boolean,
    default: false,
  },
  guardadoOk: {
    type: Boolean,
    default: false,
  },
  errorGuardado: {
    type: String,
    default: '',
  },
  errorClasificacion: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['volver-a-jugar', 'cambiar-alias'])
const botonVolver = ref(null)

watch(
  () => props.guardando,
  (estaGuardando) => {
    if (!estaGuardando) {
      nextTick(() => {
        botonVolver.value?.focus()
      })
    }
  },
  { immediate: true },
)
</script>

<template>
  <section class="resultado">
    <div class="tarjeta bloque">
      <div>
        <h2 class="titulo-bloque">Resultado final</h2>
        <p class="jugador">Jugador: {{ resumen.alias }}</p>
      </div>

      <div class="resumen-grid">
        <div class="dato-caja">
          <span class="dato-etiqueta">Aciertos</span>
          <strong class="dato-valor">{{ resumen.aciertos }}</strong>
        </div>
        <div class="dato-caja">
          <span class="dato-etiqueta">Errores</span>
          <strong class="dato-valor">{{ resumen.errores }}</strong>
        </div>
        <div class="dato-caja">
          <span class="dato-etiqueta">Puntaje</span>
          <strong class="dato-valor">{{ resumen.puntaje }} / 100</strong>
        </div>
      </div>

      <p v-if="guardando" class="aviso" role="status">Guardando resultado...</p>
      <p v-else-if="errorGuardado" class="aviso aviso-error" role="alert">
        {{ errorGuardado }}
      </p>
      <p v-else-if="guardadoOk" class="aviso aviso-ok" role="status">
        Partida guardada en el historial.
      </p>

      <div class="acciones">
        <button
          ref="botonVolver"
          type="button"
          class="btn btn-primario"
          :disabled="guardando"
          @click="emit('volver-a-jugar')"
        >
          Volver a jugar
        </button>
        <button
          type="button"
          class="btn btn-secundario"
          :disabled="guardando"
          @click="emit('cambiar-alias')"
        >
          Cambiar alias
        </button>
      </div>
    </div>

    <div class="tarjeta bloque">
      <h2 class="titulo-bloque">Clasificacion</h2>
      <TablaClasificacion :partidas="top5" :cargando="guardando" :error="errorClasificacion" />
    </div>
  </section>
</template>

<style scoped>
.resultado {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.bloque {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.titulo-bloque {
  font-size: 1.2rem;
}

.jugador {
  color: var(--muted);
  margin-top: 4px;
}

.resumen-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.dato-caja {
  border: 1px solid var(--border);
  border-radius: 6px;
  background-color: var(--bg);
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.dato-etiqueta {
  color: var(--muted);
  font-size: 0.85rem;
}

.dato-valor {
  font-size: 1.25rem;
}

.acciones {
  display: flex;
  gap: 10px;
}

@media (max-width: 480px) {
  .resumen-grid {
    grid-template-columns: 1fr;
  }

  .acciones {
    flex-direction: column;
  }
}
</style>
