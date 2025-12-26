<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">Bus Routes</h1>
        <p class="text-gray-600 dark:text-gray-400">Explore all available bus routes and stops</p>
      </div>

      <!-- Search and Tabs -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4 mb-6">
        <SearchBar placeholder="Search routes or stops..." />
        
        <div class="flex gap-4 mt-4 border-b border-gray-200 dark:border-gray-700">
          <button
            @click="activeTab = 'routes'"
            class="pb-3 px-2 font-semibold transition-colors relative"
            :class="activeTab === 'routes' 
              ? 'text-primary-600 dark:text-primary-400' 
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'"
          >
            Routes
            <div 
              v-if="activeTab === 'routes'"
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400"
            ></div>
          </button>
          <button
            @click="activeTab = 'stops'"
            class="pb-3 px-2 font-semibold transition-colors relative"
            :class="activeTab === 'stops' 
              ? 'text-primary-600 dark:text-primary-400' 
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'"
          >
            Stops
            <div 
              v-if="activeTab === 'stops'"
              class="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 dark:bg-primary-400"
            ></div>
          </button>
        </div>
      </div>

      <!-- Content -->
      <div v-if="activeTab === 'routes'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <RouteCard
          v-for="route in filteredRoutes"
          :key="route.id"
          :route="route"
          @view-route="viewRouteOnMap"
        />
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StopCard
          v-for="stop in filteredStops"
          :key="stop.id"
          :stop="stop"
          @view-stop="viewStopOnMap"
        />
      </div>

      <!-- No Results -->
      <div 
        v-if="(activeTab === 'routes' && filteredRoutes.length === 0) || 
             (activeTab === 'stops' && filteredStops.length === 0)"
        class="text-center py-12"
      >
        <p class="text-gray-500 dark:text-gray-400 text-lg">No results found</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useBusStore } from '@/stores/busStore'
import SearchBar from '@/components/SearchBar.vue'
import RouteCard from '@/components/RouteCard.vue'
import StopCard from '@/components/StopCard.vue'

const busStore = useBusStore()
const router = useRouter()
const activeTab = ref<'routes' | 'stops'>('routes')

const filteredRoutes = computed(() => busStore.filteredRoutes)
const filteredStops = computed(() => busStore.filteredStops)

function viewRouteOnMap(routeId: string) {
  busStore.setSelectedRoute(routeId)
  router.push({ name: 'map', params: { routeId } })
}

function viewStopOnMap(stopId: string) {
  busStore.setSelectedStop(stopId)
  router.push({ name: 'map', params: { stopId } })
}
</script>
