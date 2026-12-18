<script setup lang="ts">
const { requests } = useRequests()
const recentRequests = computed(() => requests.value.slice(0, 3))
</script>

<template>
  <div>
    <h1 class="page-title">Обзор</h1>
    <p class="page-subtitle">Обзор работы поддержки</p>

    <StatCardsRow />

    <section>
      <h2 class="section-title">Последние заявки</h2>
      <div class="section-action">
        <NuxtLink to="/requests" class="btn-primary all-req-btn">Все заявки</NuxtLink>
      </div>

      <RequestsTable :items="recentRequests" />
    </section>
  </div>
</template>

<style scoped>
.page-title { font-size: 32px; font-weight: 700; margin-bottom: 6px; }
.page-subtitle { color: var(--text-muted); font-size: 14px; margin-bottom: 24px; }
.section-title { font-size: 20px; font-weight: 700; margin-bottom: 14px; }
.section-action { margin-bottom: 20px; }

@media (max-width: 600px) {
  .all-req-btn { width: 100%; }
}
</style>

