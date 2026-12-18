<script setup lang="ts">
import type { RequestPriority } from '~/types/workflow'
import { PRIORITY_LABELS } from '~/utils/mockRequests'

defineProps<{ priority: RequestPriority }>()

const icons: Record<RequestPriority, string> = {
  critical: '▲',
  high: '»',
  normal: '=',
  low: '⌄'
}
</script>

<template>
  <span class="priority-item" :class="`prio-${priority}`">
    <span class="prio-icon">{{ icons[priority] }}</span>
    <span>{{ PRIORITY_LABELS[priority] }}</span>
  </span>
</template>

<style scoped>
.priority-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-muted);
  white-space: nowrap;
}
.prio-critical .prio-icon { color: #f87171; }
.prio-high .prio-icon { color: #fbbf24; transform: rotate(-90deg); display: inline-block; }
.prio-normal .prio-icon { color: #818cf8; }
.prio-low .prio-icon { color: #38bdf8; }
</style>
