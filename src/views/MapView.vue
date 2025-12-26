<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">Interactive Map</h1>
        <p class="text-gray-600 dark:text-gray-400">Track buses in real-time</p>
      </div>

      <!-- Map Container -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4" style="height: calc(100vh - 250px);">
        <MapView 
          :selected-route="selectedRoute"
          :selected-stop="selectedStop"
          @bus-click="handleBusClick"
          @stop-click="handleStopClick"
        />
      </div>

      <!-- Info Panel -->
      <div v-if="selectedRoute || selectedStop" class="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <div v-if="selectedRoute" class="space-y-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div 
                class="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                :style="{ backgroundColor: selectedRouteData?.color }"
              >
                {{ selectedRouteData?.number }}
              </div>
              <div>
                <h2 class="text-2xl font-bold dark:text-white">{{ selectedRouteData?.name }}</h2>
                <p class="text-gray-600 dark:text-gray-400">Route {{ selectedRouteData?.number }}</p>
              </div>
            </div>
            <button @click="clearSelection" class="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div class="grid grid-cols-3 gap-4">
            <div class="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <p class="text-2xl font-bold dark:text-white">{{ activeBuses.length }}</p>
              <p class="text-sm text-gray-600 dark:text-gray-400">Active Buses</p>
            </div>
            <div class="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <p class="text-2xl font-bold dark:text-white">{{ selectedRouteData?.stops.length }}</p>
              <p class="text-sm text-gray-600 dark:text-gray-400">Total Stops</p>
            </div>
            <div class="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded">
              <p class="text-2xl font-bold dark:text-white">{{ selectedRouteData?.frequency }} min</p>
              <p class="text-sm text-gray-600 dark:text-gray-400">Frequency</p>
            </div>
          </div>
        </div>

        <div v-if="selectedStop" class="space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="text-2xl font-bold dark:text-white">{{ selectedStopData?.name }}</h2>
              <p class="text-gray-600 dark:text-gray-400">Routes: {{ selectedStopData?.routes.join(', ') }}</p>
            </div>
            <button @click="clearSelection" class="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div>
            <h3 class="font-semibold mb-2 dark:text-white">Upcoming Buses:</h3>
            <div class="space-y-2">
              <div 
                v-for="(item, index) in upcomingBuses"
                :key="index"
                class="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded"
              >
                <div class="flex items-center gap-3">
                  <div 
                    class="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    :style="{ backgroundColor: item.route.color }"
                  >
                    {{ item.route.number }}
                  </div>
                  <span class="font-medium dark:text-white">{{ item.route.name }}</span>
                </div>
                <span class="font-bold text-primary-600 dark:text-primary-400">{{ item.eta }} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useBusStore } from '@/stores/busStore'
import MapView from '@/components/MapView.vue'

const route = useRoute()
const busStore = useBusStore()

const selectedRoute = ref<string | null>(null)
const selectedStop = ref<string | null>(null)

const selectedRouteData = computed(() => 
  selectedRoute.value ? busStore.getRouteById(selectedRoute.value) : null
)

const selectedStopData = computed(() => 
  selectedStop.value ? busStore.getStopById(selectedStop.value) : null
)

const activeBuses = computed(() => 
  selectedRoute.value ? busStore.getBusesByRoute(selectedRoute.value) : []
)

const upcomingBuses = computed(() => 
  selectedStop.value ? busStore.getUpcomingBusesAtStop(selectedStop.value) : []
)

function handleBusClick(busId: string) {
  console.log('Bus clicked:', busId)
}

function handleStopClick(stopId: string) {
  selectedStop.value = stopId === selectedStop.value ? null : stopId
  selectedRoute.value = null
}

function clearSelection() {
  selectedRoute.value = null
  selectedStop.value = null
}

// Handle route params
watch(() => route.params, (params) => {
  if (params.routeId) {
    selectedRoute.value = params.routeId as string
    selectedStop.value = null
  } else if (params.stopId) {
    selectedStop.value = params.stopId as string
    selectedRoute.value = null
  }
}, { immediate: true })
</script>
