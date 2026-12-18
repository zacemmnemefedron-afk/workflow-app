<script setup lang="ts">
const { stats } = useRequests()

const cards = computed(() => [
  { label: 'Новые заявки', value: stats.value.newCount, hint: 'Ожидают назначения' },
  { label: 'В работе', value: stats.value.inProgressCount, hint: 'Назначены исполнителям' },
  { label: 'Ожидают ответа', value: stats.value.waitingCount, hint: 'Нужна информация' },
  { label: 'Решены', value: stats.value.resolvedCount, hint: 'За эту неделю' }
])
</script>

<template>
  <div class="stats-grid">
    <div v-for="card in cards" :key="card.label" class="card stat-card">
      <div class="stat-label">{{ card.label }}</div>
      <div class="stat-value">{{ card.value }}</div>
      <div class="stat-hint">{{ card.hint }}</div>
    </div>
  </div>
</template>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 32px;
}
.stat-label {
  font-size: 13px;
  color: var(--text-muted);
  margin-bottom: 12px;
}
.stat-value {
  font-size: 32px;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 12px;
}
.stat-hint {
  font-size: 12px;
  color: var(--text-dim);
}

@media (max-width: 900px) {
  .stats-grid {
    gap: 12px;
  }
  .stat-card {
    padding: 16px;
  }
}

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>

