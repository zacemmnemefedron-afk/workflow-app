<script setup lang="ts">
import type { RequestStatus } from '~/types/workflow'
import { STATUS_LABELS } from '~/utils/mockRequests'

defineProps<{ status: RequestStatus }>()
</script>

<template>
  <span class="status-badge" :class="`status-${status}`">
    <span class="dot" />
    {{ STATUS_LABELS[status] }}
  </span>
</template>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid transparent;
  white-space: nowrap;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.status-new {
  background: rgba(129, 140, 248, 0.14);
  color: #a5b4fc;
  border-color: rgba(129, 140, 248, 0.3);
}
.status-assigned {
  background: rgba(45, 212, 191, 0.14);
  color: #5eead4;
  border-color: rgba(45, 212, 191, 0.3);
}
.status-in_progress {
  background: rgba(251, 191, 36, 0.14);
  color: #fcd34d;
  border-color: rgba(251, 191, 36, 0.3);
}
.status-waiting {
  background: rgba(148, 163, 184, 0.14);
  color: #cbd5e1;
  border-color: rgba(148, 163, 184, 0.3);
}
.status-resolved {
  background: rgba(52, 211, 153, 0.14);
  color: #6ee7b7;
  border-color: rgba(52, 211, 153, 0.3);
}
.status-closed {
  background: rgba(100, 116, 139, 0.16);
  color: #94a3b8;
  border-color: rgba(100, 116, 139, 0.3);
}
</style>
