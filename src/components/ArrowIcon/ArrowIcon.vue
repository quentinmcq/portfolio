<template>
  <svg
    aria-hidden="true"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="PATHS[direction]" />
  </svg>
</template>

<script setup lang="ts">
type Direction = 'left' | 'right' | 'up' | 'up-right'

const PATHS: Record<Direction, string> = {
  left: 'M19 12H5M11 6l-6 6 6 6',
  right: 'M5 12h14M13 6l6 6-6 6',
  up: 'M12 19V5M6 11l6-6 6 6',
  'up-right': 'M7 17 17 7M9 7h8v8'
}

const {
  direction = 'up-right',
  size,
  strokeWidth = 1.5
} = defineProps<{
  direction?: Direction
  size?: number
  strokeWidth?: number
}>()
</script>
