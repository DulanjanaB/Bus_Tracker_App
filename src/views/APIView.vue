<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          🚊 Live Data API
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          Real-time data from Graz Linien API
        </p>
      </div>

      <!-- API Status -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div 
              class="w-3 h-3 rounded-full animate-pulse"
              :class="loading ? 'bg-yellow-500' : error ? 'bg-red-500' : 'bg-green-500'"
            ></div>
            <div>
              <h2 class="text-lg font-bold dark:text-white">API Status</h2>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ loading ? 'Loading...' : error ? 'Error' : 'Connected' }}
              </p>
            </div>
          </div>
          <button
            @click="loadData"
            :disabled="loading"
            class="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors disabled:opacity-50"
          >
            🔄 Aktualisieren
          </button>
        </div>

        <!-- API Info -->
        <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p class="text-2xl font-bold dark:text-white">{{ routes.length }}</p>
            <p class="text-sm text-gray-600 dark:text-gray-400">Routes</p>
          </div>
          <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p class="text-2xl font-bold dark:text-white">{{ stops.length }}</p>
            <p class="text-sm text-gray-600 dark:text-gray-400">Stops</p>
          </div>
          <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <p class="text-2xl font-bold dark:text-white">{{ vehicles.length }}</p>
            <p class="text-sm text-gray-600 dark:text-gray-400">Vehicles</p>
          </div>
        </div>
      </div>

      <!-- Grid Layout -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Real-time Departures -->
        <div>
          <h2 class="text-2xl font-bold dark:text-white mb-4">Real-time Departures</h2>
          <div class="space-y-4">
            <RealtimeDepartures 
              stopId="60200001" 
              :auto-refresh="true"
              :refresh-interval="30000"
            />
          </div>
        </div>

        <!-- Routes List -->
        <div>
          <h2 class="text-2xl font-bold dark:text-white mb-4">Available Routes</h2>
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
            <div v-if="loading" class="text-center py-4">
              <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
            </div>
            <div v-else class="space-y-3">
              <div
                v-for="route in routes"
                :key="route.id"
                class="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700"
              >
                <div 
                  class="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                  :style="{ backgroundColor: `#${route.color}` }"
                >
                  {{ route.shortName }}
                </div>
                <div class="flex-1">
                  <p class="font-semibold dark:text-white">{{ route.longName }}</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">
                    {{ route.routeType === 0 ? '🚊 Tram' : '🚌 Bus' }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- API Documentation -->
      <div class="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
        <h3 class="text-lg font-bold text-blue-900 dark:text-blue-300 mb-3">
          📚 API Integration Notes
        </h3>
        <div class="space-y-2 text-sm text-blue-800 dark:text-blue-400">
          <p>
            <strong>Status:</strong> Currently using mock data. To use real Graz Linien data:
          </p>
          <ol class="list-decimal list-inside space-y-1 ml-4">
            <li>Visit <a href="https://www.data.gv.at/" target="_blank" class="underline">data.gv.at</a> for GTFS data</li>
            <li>Contact <a href="https://www.holding-graz.at/" target="_blank" class="underline">Holding Graz</a> for API access</li>
            <li>Replace mock methods in <code class="bg-blue-100 dark:bg-blue-900 px-1 rounded">grazLinienAPI.ts</code></li>
            <li>Add API keys to environment variables</li>
          </ol>
          <p class="mt-3">
            <strong>Available Endpoints:</strong> stops, routes, vehicle-positions, departures
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useGrazLinienAPI } from '@/composables/useGrazLinienAPI'
import RealtimeDepartures from '@/components/RealtimeDepartures.vue'

const { 
  stops, 
  routes, 
  vehicles, 
  loading, 
  error,
  loadInitialData,
  startAutoRefresh
} = useGrazLinienAPI()

async function loadData() {
  await loadInitialData()
}

onMounted(async () => {
  await loadData()
  startAutoRefresh(30000) // Refresh every 30 seconds
})
</script>
