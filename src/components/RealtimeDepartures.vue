<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-bold dark:text-white">
        🚊 Real-time Departures
      </h3>
      <button 
        @click="refresh"
        :disabled="loading"
        class="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-50"
        title="Aktualisieren"
      >
        <svg 
          class="w-5 h-5 dark:text-white" 
          :class="{ 'animate-spin': loading }"
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      </button>
    </div>

    <div v-if="loading && !departures.length" class="text-center py-4">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
      <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">Loading departures...</p>
    </div>

    <div v-else-if="error" class="text-center py-4 text-red-500">
      <p>{{ error }}</p>
    </div>

    <div v-else-if="!departures.length" class="text-center py-4 text-gray-500 dark:text-gray-400">
      <p>No departures found</p>
    </div>

    <div v-else class="space-y-2">
      <div
        v-for="(departure, index) in departures"
        :key="index"
        class="flex items-center justify-between p-3 rounded-lg transition-colors"
        :class="departure.isRealtime 
          ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
          : 'bg-gray-50 dark:bg-gray-700'"
      >
        <div class="flex items-center gap-3 flex-1">
          <div 
            class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
            :style="{ backgroundColor: getRouteColor(departure.routeId) }"
          >
            {{ departure.routeShortName }}
          </div>
          <div class="flex-1">
            <p class="font-semibold dark:text-white">{{ departure.destination }}</p>
            <div class="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span v-if="departure.isRealtime" class="flex items-center gap-1">
                <span class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Real-time
              </span>
              <span v-else>Scheduled</span>
            </div>
          </div>
        </div>
        <div class="text-right">
          <p class="text-xl font-bold text-primary-600 dark:text-primary-400">
            {{ departure.formattedTime }}
          </p>
        </div>
      </div>
    </div>

    <div v-if="lastUpdate" class="mt-4 text-xs text-center text-gray-500 dark:text-gray-400">
      Last updated: {{ lastUpdate }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useGrazLinienAPI } from '@/composables/useGrazLinienAPI'

const props = defineProps<{
  stopId: string
  autoRefresh?: boolean
  refreshInterval?: number // in milliseconds
}>()

const { fetchDepartures, getFormattedDepartures, routes } = useGrazLinienAPI()

const loading = ref(false)
const error = ref<string | null>(null)
const lastUpdate = ref<string>('')
const rawDepartures = ref<any[]>([])

const departures = computed(() => {
  return rawDepartures.value.map(dep => ({
    ...dep,
    formattedTime: formatTime(dep.departureTime)
  }))
})

async function refresh() {
  loading.value = true
  error.value = null
  
  try {
    const data = await fetchDepartures(props.stopId)
    rawDepartures.value = data
    lastUpdate.value = new Date().toLocaleTimeString('de-AT', { hour: '2-digit', minute: '2-digit' })
  } catch (err) {
    error.value = 'Error loading departures'
    console.error('Error fetching departures:', err)
  } finally {
    loading.value = false
  }
}

function formatTime(timestamp: number): string {
  const minutes = Math.floor((timestamp - Date.now()) / 60000)
  if (minutes < 1) return 'Now'
  if (minutes === 1) return '1 min'
  return `${minutes} min`
}

function getRouteColor(routeId: string): string {
  const route = routes.value.find(r => r.id === routeId)
  return route ? `#${route.color}` : '#6B7280'
}

onMounted(() => {
  refresh()
  
  if (props.autoRefresh) {
    setInterval(refresh, props.refreshInterval || 30000)
  }
})
</script>
