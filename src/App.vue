<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterLink, RouterView } from 'vue-router'
import { useBusStore } from '@/stores/busStore'

const busStore = useBusStore()

onMounted(() => {
  busStore.initDarkMode()
  busStore.startSimulation()
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Navbar -->
    <nav class="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <!-- Logo and Brand -->
          <div class="flex items-center gap-3">
            <span class="text-3xl">�</span>
            <div>
              <h1 class="text-xl font-bold text-gray-900 dark:text-white">Graz Linien</h1>
              <p class="text-xs text-gray-500 dark:text-gray-400">Live Tracker</p>
            </div>
          </div>

          <!-- Navigation Links -->
          <div class="hidden md:flex items-center space-x-4">
            <RouterLink
              to="/"
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="$route.name === 'dashboard' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              📊 Dashboard
            </RouterLink>
            <RouterLink
              to="/routes"
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="$route.name === 'routes' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              🗺️ Routes
            </RouterLink>
            <RouterLink
              to="/map"
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="$route.name === 'map' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              🌍 Map
            </RouterLink>
            <RouterLink
              to="/favorites"
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="$route.name === 'favorites' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              ⭐ Favorites
            </RouterLink>
            <RouterLink
              to="/api"
              class="px-3 py-2 rounded-md text-sm font-medium transition-colors"
              :class="$route.name === 'api' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              🔌 API
            </RouterLink>
          </div>

          <!-- Dark Mode Toggle -->
          <button
            @click="busStore.toggleDarkMode()"
            class="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle dark mode"
          >
            <span v-if="busStore.isDarkMode" class="text-xl">☀️</span>
            <span v-else class="text-xl">🌙</span>
          </button>
        </div>

        <!-- Mobile Navigation -->
        <div class="md:hidden pb-3">
          <div class="flex flex-wrap gap-2">
            <RouterLink
              to="/"
              class="px-3 py-2 rounded-md text-xs font-medium transition-colors"
              :class="$route.name === 'dashboard' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              📊 Dashboard
            </RouterLink>
            <RouterLink
              to="/routes"
              class="px-3 py-2 rounded-md text-xs font-medium transition-colors"
              :class="$route.name === 'routes' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              🗺️ Routes
            </RouterLink>
            <RouterLink
              to="/map"
              class="px-3 py-2 rounded-md text-xs font-medium transition-colors"
              :class="$route.name === 'map' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              🌍 Map
            </RouterLink>
            <RouterLink
              to="/favorites"
              class="px-3 py-2 rounded-md text-xs font-medium transition-colors"
              :class="$route.name === 'favorites' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              ⭐ Favorites
            </RouterLink>
            <RouterLink
              to="/api"
              class="px-3 py-2 rounded-md text-xs font-medium transition-colors"
              :class="$route.name === 'api' 
                ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'"
            >
              🔌 API
            </RouterLink>
          </div>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <RouterView />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
</style>
