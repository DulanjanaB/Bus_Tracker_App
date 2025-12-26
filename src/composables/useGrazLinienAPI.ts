import { ref, onMounted, onUnmounted } from 'vue'
import { grazLinienAPI, formatDepartureTime } from '@/services/grazLinienAPI'
import type { GrazLinienStop, GrazLinienRoute, GrazLinienVehicle, GrazLinienDeparture } from '@/services/grazLinienAPI'

/**
 * Composable for fetching and managing Graz Linien API data
 */
export function useGrazLinienAPI() {
  const stops = ref<GrazLinienStop[]>([])
  const routes = ref<GrazLinienRoute[]>([])
  const vehicles = ref<GrazLinienVehicle[]>([])
  const departures = ref<Map<string, GrazLinienDeparture[]>>(new Map())
  
  const loading = ref(false)
  const error = ref<string | null>(null)
  
  let refreshInterval: number | null = null

  /**
   * Load all initial data
   */
  async function loadInitialData() {
    loading.value = true
    error.value = null
    
    try {
      const [stopsData, routesData, vehiclesData] = await Promise.all([
        grazLinienAPI.getStops(),
        grazLinienAPI.getRoutes(),
        grazLinienAPI.getVehiclePositions()
      ])
      
      stops.value = stopsData
      routes.value = routesData
      vehicles.value = vehiclesData
      
      console.log('✅ Graz Linien data loaded successfully')
    } catch (err) {
      error.value = 'Failed to load Graz Linien data'
      console.error('Error loading data:', err)
    } finally {
      loading.value = false
    }
  }

  /**
   * Refresh vehicle positions
   */
  async function refreshVehiclePositions(routeId?: string) {
    try {
      const vehiclesData = await grazLinienAPI.getVehiclePositions(routeId)
      vehicles.value = vehiclesData
    } catch (err) {
      console.error('Error refreshing vehicle positions:', err)
    }
  }

  /**
   * Fetch departures for a specific stop
   */
  async function fetchDepartures(stopId: string) {
    try {
      const departuresData = await grazLinienAPI.getDepartures(stopId)
      departures.value.set(stopId, departuresData)
      return departuresData
    } catch (err) {
      console.error(`Error fetching departures for stop ${stopId}:`, err)
      return []
    }
  }

  /**
   * Start auto-refresh of vehicle positions
   */
  function startAutoRefresh(intervalMs: number = 30000) {
    if (refreshInterval) return
    
    refreshInterval = window.setInterval(() => {
      refreshVehiclePositions()
      console.log('🔄 Auto-refreshing vehicle positions...')
    }, intervalMs)
  }

  /**
   * Stop auto-refresh
   */
  function stopAutoRefresh() {
    if (refreshInterval) {
      clearInterval(refreshInterval)
      refreshInterval = null
    }
  }

  /**
   * Get departures with formatted times
   */
  function getFormattedDepartures(stopId: string) {
    const stopDepartures = departures.value.get(stopId) || []
    return stopDepartures.map(dep => ({
      ...dep,
      formattedTime: formatDepartureTime(dep.departureTime),
      isRealtime: dep.realtime
    }))
  }

  // Cleanup on unmount
  onUnmounted(() => {
    stopAutoRefresh()
  })

  return {
    // State
    stops,
    routes,
    vehicles,
    departures,
    loading,
    error,
    
    // Methods
    loadInitialData,
    refreshVehiclePositions,
    fetchDepartures,
    getFormattedDepartures,
    startAutoRefresh,
    stopAutoRefresh,
    
    // Utils
    formatDepartureTime
  }
}
