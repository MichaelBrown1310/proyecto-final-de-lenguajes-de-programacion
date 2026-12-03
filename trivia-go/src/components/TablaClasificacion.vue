<script setup>
defineProps({
  partidas: {
    type: Array,
    default: () => [],
  },
  cargando: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div>
    <p v-if="error" class="aviso aviso-error" role="alert">
      {{ error }}
    </p>
    <p v-else-if="cargando" class="texto-suave">Cargando clasificacion...</p>
    <p v-else-if="partidas.length === 0" class="texto-suave">
      Aun no hay partidas guardadas.
    </p>
    <div v-else class="tabla-contenedor">
      <table class="tabla">
        <thead>
          <tr>
            <th>#</th>
            <th>Alias</th>
            <th>Aciertos</th>
            <th>Puntaje</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(partida, indice) in partidas" :key="partida.numero ?? indice">
            <td>{{ indice + 1 }}</td>
            <td>{{ partida.alias }}</td>
            <td>{{ partida.aciertos }}</td>
            <td>{{ partida.puntaje }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.texto-suave {
  color: var(--muted);
  font-size: 0.95rem;
}
</style>
