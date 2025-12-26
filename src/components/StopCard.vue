<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
    <div class="flex items-start justify-between mb-3">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <span class="text-2xl">🚏</span>
          <h3 class="font-bold text-lg dark:text-white">{{ stop.name }}</h3>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-400">
          Routes: {{ stop.routes.join(', ') }}
        </p>
      </div>
      
      <button 
        @click="toggleFavorite"
        class="text-2xl hover:scale-110 transition-transform"
        :class="isFav ? 'text-yellow-500' : 'text-gray-300 dark:text-gray-600'"
      >
        {{ isFav ? '★' : '☆' }}
      </button>
    </div>

    <!-- Upcoming Buses -->
    <div v-if="upcomingBuses.length > 0" class="space-y-2 mb-3">
      <p class="text-xs font-semibold text-gray-700 dark:text-gray-300">Next Arrivals:</p>
      <div 
        v-for="(item, index) in upcomingBuses.slice(0, 3)" 
        :key="index"
        class="flex items-center justify-between py-2 px-3 bg-gray-50 dark:bg-gray-700 rounded"
      >
        <div class="flex items-center gap-2">
          <div 
            class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            :style="{ backgroundColor: item.route.color }"
          >
            {{ item.route.number }}
          </div>
          <span class="text-sm font-medium dark:text-white">{{ item.route.name }}</span>
        </div>
        <span class="text-sm font-bold text-primary-600 dark:text-primary-400">
          {{ item.eta }} min
        </span>
      </div>
    </div>

    <div v-else class="text-center py-4 text-gray-500 dark:text-gray-400 text-sm">
      No buses arriving soon
    </div>

    <button
      @click="handleViewStop"
      class="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
    >
      View on Map
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useBusStore } from '@/stores/busStore'
import type { BusStop } from '@/data/mockData'

const props = defineProps<{
  stop: BusStop
}>()

const emit = defineEmits<{
  viewStop: [stopId: string]
}>()

const busStore = useBusStore()

const upcomingBuses = computed(() => {
  return busStore.getUpcomingBusesAtStop(props.stop.id)
})

const isFav = computed(() => {
  return busStore.isFavorite(props.stop.id)
})

function toggleFavorite() {
  busStore.toggleFavorite(props.stop.id)
}

function handleViewStop() {
  emit('viewStop', props.stop.id)
}
</script>
