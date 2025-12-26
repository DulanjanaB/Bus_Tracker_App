<template>
  <div class="bg-gradient-to-br from-primary-500 to-primary-700 dark:from-primary-600 dark:to-primary-900 rounded-lg shadow-md p-6 text-white">
    <div class="flex items-center justify-between mb-2">
      <span class="text-4xl">{{ icon }}</span>
      <div 
        v-if="trend"
        class="flex items-center gap-1 text-sm"
        :class="trend === 'up' ? 'text-green-300' : 'text-red-300'"
      >
        <span>{{ trend === 'up' ? '↑' : '↓' }}</span>
      </div>
    </div>
    
    <h3 class="text-3xl font-bold mb-1">{{ value }}</h3>
    <p class="text-primary-100 text-sm">{{ label }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  value: string | number
  label: string
  trend?: 'up' | 'down'
}>()
</script>
