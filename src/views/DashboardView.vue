<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-bold text-gray-900 dark:text-white mb-2">Dashboard</h1>
        <p class="text-gray-600 dark:text-gray-400">Graz Linien Real-time Tracking</p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon="🚊" :value="stats.totalBuses" label="Vehicles" />
        <StatCard icon="🚏" :value="stats.totalStops" label="Stops" />
        <StatCard icon="🗺️" :value="stats.totalRoutes" label="Routes" />
        <StatCard icon="📊" :value="`${stats.avgOccupancy}%`" label="Avg Occupancy" />
      </div>

      <!-- Main Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Map Section -->
        <div class="lg:col-span-2">
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
            <h2 class="text-xl font-bold mb-4 dark:text-white">Live Map</h2>
            <MapView 
              :selected-route="selectedRoute"
              :selected-stop="selectedStop"
              @bus-click="handleBusClick"
              @stop-click="handleStopClick"
            />
          </div>
        </div>

        <!-- Sidebar -->
        <div class="space-y-6">
          <!-- Active Routes -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
            <h2 class="text-xl font-bold mb-4 dark:text-white">Active Routes</h2>
            <div class="space-y-3 max-h-64 overflow-y-auto">
              <button
                v-for="route in busStore.routes"
                :key="route.id"
                @click="selectRoute(route.id)"
                class="w-full flex items-center gap-3 p-3 rounded-lg transition-colors"
                :class="selectedRoute === route.id 
                  ? 'bg-primary-100 dark:bg-primary-900/30' 
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'"
              >
                <div 
                  class="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  :style="{ backgroundColor: route.color }"
                >
                  {{ route.number }}
                </div>
                <div class="text-left flex-1">
                  <p class="font-semibold dark:text-white text-sm">{{ route.name }}</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400">
                    {{ busStore.getBusesByRoute(route.id).length }} buses
                  </p>
                </div>
              </button>
            </div>
          </div>

          <!-- Recent Activity -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-4">
            <h2 class="text-xl font-bold mb-4 dark:text-white">System Status</h2>
            <div class="space-y-3">
              <div class="flex items-center justify-between py-2">
                <span class="text-sm text-gray-600 dark:text-gray-400">System Status</span>
                <span class="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full font-semibold">
                  Online
                </span>
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="text-sm text-gray-600 dark:text-gray-400">Last Update</span>
                <span class="text-sm font-semibold dark:text-white">Just now</span>
              </div>
              <div class="flex items-center justify-between py-2">
                <span class="text-sm text-gray-600 dark:text-gray-400">Active Buses</span>
                <span class="text-sm font-semibold dark:text-white">{{ stats.activeBuses }}/{{ stats.totalBuses }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useBusStore } from '@/stores/busStore'
import MapView from '@/components/MapView.vue'
import StatCard from '@/components/StatCard.vue'

const busStore = useBusStore()
const selectedRoute = ref<string | null>(null)
const selectedStop = ref<string | null>(null)

const stats = computed(() => busStore.stats)

function selectRoute(routeId: string) {
  if (selectedRoute.value === routeId) {
    selectedRoute.value = null
  } else {
    selectedRoute.value = routeId
    selectedStop.value = null
  }
}

function handleBusClick(busId: string) {
  console.log('Bus clicked:', busId)
}

function handleStopClick(stopId: string) {
  selectedStop.value = stopId === selectedStop.value ? null : stopId
}
</script>
