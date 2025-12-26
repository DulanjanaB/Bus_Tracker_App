<template>
  <div class="relative h-full w-full rounded-lg overflow-hidden shadow-lg">
    <div ref="mapContainer" class="w-full h-full min-h-[400px]"></div>
    
    <!-- Map Legend -->
    <div class="absolute bottom-4 right-4 bg-white dark:bg-gray-800 p-3 rounded-lg shadow-lg z-[1000]">
      <h3 class="text-sm font-semibold mb-2 dark:text-white">Legend</h3>
      <div class="space-y-1 text-xs">
        <p class="font-semibold text-gray-700 dark:text-gray-300 mb-1">🚊 Trams</p>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full" style="background-color: #E30613"></div>
          <span class="dark:text-gray-300">Line 1</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full" style="background-color: #0066B3"></div>
          <span class="dark:text-gray-300">Line 3</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full" style="background-color: #F7941D"></div>
          <span class="dark:text-gray-300">Line 6</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full" style="background-color: #7EC845"></div>
          <span class="dark:text-gray-300">Line 7</span>
        </div>
        <p class="font-semibold text-gray-700 dark:text-gray-300 mt-2 mb-1">🚌 Buses</p>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full" style="background-color: #FF6B9D"></div>
          <span class="dark:text-gray-300">Line 30</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="w-4 h-4 rounded-full" style="background-color: #9B59B6"></div>
          <span class="dark:text-gray-300">Line 32</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import L from 'leaflet'
import { useBusStore } from '@/stores/busStore'

const props = defineProps<{
  selectedRoute?: string | null
  selectedStop?: string | null
}>()

const emit = defineEmits<{
  busClick: [busId: string]
  stopClick: [stopId: string]
}>()

const mapContainer = ref<HTMLElement>()
const map = ref<L.Map>()
const busStore = useBusStore()

const busMarkers = ref<Map<string, L.Marker>>(new Map())
const stopMarkers = ref<Map<string, L.CircleMarker>>(new Map())
const routePolylines = ref<Map<string, L.Polyline>>(new Map())

// Custom bus icon
const createBusIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-bus-marker',
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
      <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" width="14" height="14">
        <path d="M4 16c0 .88.39 1.67 1 2.22V20c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h8v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1.78c.61-.55 1-1.34 1-2.22V6c0-3.5-3.58-4-8-4s-8 .5-8 4v10zm3.5 1c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm1.5-6H6V6h12v5z"/>
      </svg>
    </div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  })
}

function initMap() {
  if (!mapContainer.value) return

  // Initialize map centered on Graz, Austria
  map.value = L.map(mapContainer.value).setView([47.0708, 15.4382], 13)

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map.value)

  renderStops()
  renderRoutes()
  renderBuses()
}

function renderStops() {
  if (!map.value) return

  // Clear existing markers
  stopMarkers.value.forEach(marker => marker.remove())
  stopMarkers.value.clear()

  busStore.stops.forEach(stop => {
    const isSelected = props.selectedStop === stop.id
    const marker = L.circleMarker([stop.lat, stop.lng], {
      radius: isSelected ? 10 : 6,
      fillColor: isSelected ? '#f59e0b' : '#3b82f6',
      color: '#fff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.8
    }).addTo(map.value!)

    marker.bindPopup(`
      <div class="p-2">
        <h3 class="font-bold">${stop.name}</h3>
        <p class="text-sm text-gray-600">Routes: ${stop.routes.join(', ')}</p>
      </div>
    `)

    marker.on('click', () => {
      emit('stopClick', stop.id)
    })

    stopMarkers.value.set(stop.id, marker)
  })
}

function renderRoutes() {
  if (!map.value) return

  // Clear existing polylines
  routePolylines.value.forEach(polyline => polyline.remove())
  routePolylines.value.clear()

  busStore.routes.forEach(route => {
    if (props.selectedRoute && props.selectedRoute !== route.id) return

    const coordinates = route.stops.map(stopId => {
      const stop = busStore.getStopById(stopId)
      return stop ? [stop.lat, stop.lng] as [number, number] : null
    }).filter(Boolean) as [number, number][]

    const polyline = L.polyline(coordinates, {
      color: route.color,
      weight: props.selectedRoute === route.id ? 5 : 3,
      opacity: props.selectedRoute === route.id ? 0.8 : 0.5,
      smoothFactor: 1
    }).addTo(map.value!)

    polyline.bindPopup(`
      <div class="p-2">
        <h3 class="font-bold">${route.name}</h3>
        <p class="text-sm text-gray-600">Route ${route.number}</p>
      </div>
    `)

    routePolylines.value.set(route.id, polyline)
  })
}

function renderBuses() {
  if (!map.value) return

  // Clear existing markers
  busMarkers.value.forEach(marker => marker.remove())
  busMarkers.value.clear()

  busStore.buses.forEach(bus => {
    if (props.selectedRoute && props.selectedRoute !== bus.routeId) return

    const route = busStore.getRouteById(bus.routeId)
    if (!route) return

    const marker = L.marker([bus.lat, bus.lng], {
      icon: createBusIcon(route.color)
    }).addTo(map.value!)

    const occupancyPercent = Math.round((bus.occupied / bus.capacity) * 100)
    marker.bindPopup(`
      <div class="p-2">
        <h3 class="font-bold">${route.name}</h3>
        <p class="text-sm">Route ${route.number}</p>
        <p class="text-sm">Next stop: ${bus.nextStopETA} min</p>
        <p class="text-sm">Occupancy: ${bus.occupied}/${bus.capacity} (${occupancyPercent}%)</p>
      </div>
    `)

    marker.on('click', () => {
      emit('busClick', bus.id)
    })

    busMarkers.value.set(bus.id, marker)
  })
}

function updateBuses() {
  busStore.buses.forEach(bus => {
    const marker = busMarkers.value.get(bus.id)
    if (marker) {
      marker.setLatLng([bus.lat, bus.lng])
    }
  })
}

onMounted(() => {
  initMap()
})

// Watch for bus updates
watch(() => busStore.buses, () => {
  updateBuses()
}, { deep: true })

// Watch for route selection changes
watch(() => props.selectedRoute, () => {
  renderRoutes()
  renderBuses()
})

// Watch for stop selection changes
watch(() => props.selectedStop, () => {
  renderStops()
})
</script>

<style scoped>
:deep(.leaflet-popup-content-wrapper) {
  border-radius: 8px;
}
</style>
