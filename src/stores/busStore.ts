import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { busStops, busRoutes, initialBuses, type Bus, type BusRoute, type BusStop } from '@/data/mockData'

export const useBusStore = defineStore('bus', () => {
  // State
  const buses = ref<Bus[]>(JSON.parse(JSON.stringify(initialBuses)))
  const routes = ref<BusRoute[]>(busRoutes)
  const stops = ref<BusStop[]>(busStops)
  const selectedRoute = ref<string | null>(null)
  const selectedStop = ref<string | null>(null)
  const searchQuery = ref('')
  const favorites = ref<string[]>(JSON.parse(localStorage.getItem('favorites') || '[]'))
  const isDarkMode = ref(localStorage.getItem('darkMode') === 'true')

  // Simulation interval ID
  let simulationInterval: number | null = null

  // Getters
  const filteredRoutes = computed(() => {
    if (!searchQuery.value) return routes.value
    const query = searchQuery.value.toLowerCase()
    return routes.value.filter(
      route =>
        route.name.toLowerCase().includes(query) ||
        route.number.includes(query)
    )
  })

  const filteredStops = computed(() => {
    if (!searchQuery.value) return stops.value
    const query = searchQuery.value.toLowerCase()
    return stops.value.filter(stop => 
      stop.name.toLowerCase().includes(query)
    )
  })

  const getBusesByRoute = computed(() => (routeId: string) => {
    return buses.value.filter(bus => bus.routeId === routeId)
  })

  const getStopsByRoute = computed(() => (routeId: string) => {
    const route = routes.value.find(r => r.id === routeId)
    if (!route) return []
    return route.stops.map(stopId => stops.value.find(s => s.id === stopId)!).filter(Boolean)
  })

  const getRouteById = computed(() => (routeId: string) => {
    return routes.value.find(r => r.id === routeId)
  })

  const getStopById = computed(() => (stopId: string) => {
    return stops.value.find(s => s.id === stopId)
  })

  const getBusesAtStop = computed(() => (stopId: string) => {
    return buses.value.filter(bus => {
      const route = getRouteById.value(bus.routeId)
      if (!route) return false
      const currentStop = route.stops[bus.currentStopIndex]
      return currentStop === stopId
    })
  })

  const getUpcomingBusesAtStop = computed(() => (stopId: string) => {
    const upcoming: Array<{ bus: Bus; route: BusRoute; eta: number }> = []
    
    buses.value.forEach(bus => {
      const route = getRouteById.value(bus.routeId)
      if (!route) return
      
      // Find if this stop is ahead on the route
      const stopIndex = route.stops.indexOf(stopId)
      if (stopIndex === -1) return
      
      const currentIndex = bus.currentStopIndex
      let stopsAhead = 0
      
      if (stopIndex > currentIndex) {
        stopsAhead = stopIndex - currentIndex
      } else if (stopIndex < currentIndex) {
        stopsAhead = route.stops.length - currentIndex + stopIndex
      } else {
        stopsAhead = 0
      }
      
      const eta = bus.nextStopETA + (stopsAhead - 1) * 3 // 3 min average between stops
      
      if (eta <= 30) { // Only show buses within 30 minutes
        upcoming.push({ bus, route, eta })
      }
    })
    
    return upcoming.sort((a, b) => a.eta - b.eta)
  })

  const stats = computed(() => {
    const totalRoutes = routes.value.length
    const totalStops = stops.value.length
    const totalBuses = buses.value.length
    const activeBuses = buses.value.length
    const avgOccupancy = Math.round(
      buses.value.reduce((sum, bus) => sum + (bus.occupied / bus.capacity) * 100, 0) / buses.value.length
    )
    
    return {
      totalRoutes,
      totalStops,
      totalBuses,
      activeBuses,
      avgOccupancy
    }
  })

  // Actions
  function setSelectedRoute(routeId: string | null) {
    selectedRoute.value = routeId
  }

  function setSelectedStop(stopId: string | null) {
    selectedStop.value = stopId
  }

  function setSearchQuery(query: string) {
    searchQuery.value = query
  }

  function toggleFavorite(id: string) {
    const index = favorites.value.indexOf(id)
    if (index > -1) {
      favorites.value.splice(index, 1)
    } else {
      favorites.value.push(id)
    }
    localStorage.setItem('favorites', JSON.stringify(favorites.value))
  }

  function isFavorite(id: string): boolean {
    return favorites.value.includes(id)
  }

  function toggleDarkMode() {
    isDarkMode.value = !isDarkMode.value
    localStorage.setItem('darkMode', String(isDarkMode.value))
    
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  function initDarkMode() {
    if (isDarkMode.value) {
      document.documentElement.classList.add('dark')
    }
  }

  // Simulate bus movement
  function startSimulation() {
    if (simulationInterval) return
    
    simulationInterval = window.setInterval(() => {
      buses.value.forEach(bus => {
        const route = getRouteById.value(bus.routeId)
        if (!route) return
        
        // Decrease ETA
        bus.nextStopETA--
        
        // If reached next stop, move to it
        if (bus.nextStopETA <= 0) {
          bus.currentStopIndex = (bus.currentStopIndex + 1) % route.stops.length
          const nextStop = stops.value.find(s => s.id === route.stops[bus.currentStopIndex])
          
          if (nextStop) {
            bus.lat = nextStop.lat
            bus.lng = nextStop.lng
          }
          
          // Random ETA for next stop (2-5 minutes)
          bus.nextStopETA = Math.floor(Math.random() * 4) + 2
          
          // Random passenger changes
          const leaving = Math.floor(Math.random() * 8)
          const boarding = Math.floor(Math.random() * 10)
          bus.occupied = Math.max(0, Math.min(bus.capacity, bus.occupied - leaving + boarding))
        } else {
          // Interpolate position between stops
          const currentStop = stops.value.find(s => s.id === route.stops[bus.currentStopIndex])
          const nextStopIndex = (bus.currentStopIndex + 1) % route.stops.length
          const nextStop = stops.value.find(s => s.id === route.stops[nextStopIndex])
          
          if (currentStop && nextStop) {
            const progress = 1 - (bus.nextStopETA / 5) // Assuming 5 min between stops
            bus.lat = currentStop.lat + (nextStop.lat - currentStop.lat) * progress
            bus.lng = currentStop.lng + (nextStop.lng - currentStop.lng) * progress
          }
        }
      })
    }, 60000) // Update every minute
  }

  function stopSimulation() {
    if (simulationInterval) {
      clearInterval(simulationInterval)
      simulationInterval = null
    }
  }

  function resetSimulation() {
    buses.value = JSON.parse(JSON.stringify(initialBuses))
  }

  return {
    // State
    buses,
    routes,
    stops,
    selectedRoute,
    selectedStop,
    searchQuery,
    favorites,
    isDarkMode,
    
    // Getters
    filteredRoutes,
    filteredStops,
    getBusesByRoute,
    getStopsByRoute,
    getRouteById,
    getStopById,
    getBusesAtStop,
    getUpcomingBusesAtStop,
    stats,
    
    // Actions
    setSelectedRoute,
    setSelectedStop,
    setSearchQuery,
    toggleFavorite,
    isFavorite,
    toggleDarkMode,
    initDarkMode,
    startSimulation,
    stopSimulation,
    resetSimulation
  }
})
