<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
    <div class="flex items-start justify-between mb-3">
      <div class="flex items-center gap-3">
        <div 
          class="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
          :style="{ backgroundColor: route.color }"
        >
          {{ route.number }}
        </div>
        <div>
          <h3 class="font-bold text-lg dark:text-white">{{ route.name }}</h3>
          <p class="text-sm text-gray-600 dark:text-gray-400">{{ activeBuses.length }} buses active</p>
        </div>
      </div>
      
      <button 
        @click="toggleFavorite"
        class="text-2xl hover:scale-110 transition-transform"
        :class="isFav ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'"
      >
        {{ isFav ? '★' : '☆' }}
      </button>
    </div>

    <div class="space-y-2 mb-3">
      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-600 dark:text-gray-400">Frequency</span>
        <span class="font-semibold dark:text-white">Every {{ route.frequency }} min</span>
      </div>
      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-600 dark:text-gray-400">Total Stops</span>
        <span class="font-semibold dark:text-white">{{ route.stops.length }}</span>
      </div>
    </div>

    <!-- Bus Status -->
    <div v-if="activeBuses.length > 0" class="mb-3">
      <p class="text-xs text-gray-600 dark:text-gray-400 mb-2">Active Buses:</p>
      <div class="flex gap-2 flex-wrap">
        <div 
          v-for="bus in activeBuses" 
          :key="bus.id"
          class="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs"
        >
          <span class="font-semibold dark:text-white">{{ getBusNumber(bus) }}</span>
          <span class="text-gray-600 dark:text-gray-400"> - {{ getOccupancyLevel(bus) }}</span>
        </div>
      </div>
    </div>

    <button
      @click="handleViewRoute"
      class="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
    >
      View on Map
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useBusStore } from '@/stores/busStore'
import type { BusRoute, Bus } from '@/data/mockData'

const props = defineProps<{
  route: BusRoute
}>()

const emit = defineEmits<{
  viewRoute: [routeId: string]
}>()

const busStore = useBusStore()

const activeBuses = computed(() => {
  return busStore.getBusesByRoute(props.route.id)
})

const isFav = computed(() => {
  return busStore.isFavorite(props.route.id)
})

function toggleFavorite() {
  busStore.toggleFavorite(props.route.id)
}

function handleViewRoute() {
  emit('viewRoute', props.route.id)
}

function getBusNumber(bus: Bus): string {
  const index = activeBuses.value.findIndex(b => b.id === bus.id)
  return `#${index + 1}`
}

function getOccupancyLevel(bus: Bus): string {
  const percent = (bus.occupied / bus.capacity) * 100
  if (percent < 30) return '🟢 Low'
  if (percent < 70) return '🟡 Medium'
  return '🔴 High'
}
</script>
