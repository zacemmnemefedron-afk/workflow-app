<script setup lang="ts">
const route = useRoute()
const {
  filteredRequests,
  paginatedRequests,
  currentPage,
  totalPages,
  pageSize,
  searchQuery,
  statusFilter,
  priorityFilter,
  assignmentFilter,
  sortOrder,
  scenario,
  resetFilters
} = useRequests()

const isCreateModalOpen = ref(false)

watchEffect(() => {
  const q = route.query.state
  if (q === 'loading' || q === 'empty' || q === 'error') {
    scenario.value = q
  } else {
    scenario.value = 'normal'
  }
})

const rangeText = computed(() => {
  const total = filteredRequests.value.length
  const start = (currentPage.value - 1) * pageSize + 1
  const end = Math.min(currentPage.value * pageSize, total)
  return `Показано ${start}–${end} из ${total}`
})
</script>

<template>
  <div>
    <div class="top-block">
      <h1 class="page-title">{{ scenario === 'normal' ? 'Рабочий день под контролем' : 'Заявки' }}</h1>
      <p class="page-subtitle">
        {{ scenario === 'normal' ? 'Заявки, которые требуют вашего внимания' : 'Все обращения в одном месте' }}
      </p>
    </div>

    <StatCardsRow v-if="scenario === 'normal'" />

    <section>
      <h2 v-if="scenario === 'normal'" class="section-title">Заявки</h2>
      <div class="section-action">
        <button type="button" class="btn-primary" @click="isCreateModalOpen = true">
          Создать заявку
        </button>
      </div>

      <div class="filters-bar" :class="{ 'filters-5': scenario === 'normal' }">
        <div>
          <label class="field-label" for="search-req">Поиск</label>
          <input
            id="search-req"
            v-model="searchQuery"
            type="search"
            class="input-control"
            placeholder="Номер или название заявки"
          >
        </div>

        <div>
          <label class="field-label" for="filter-status">Статус</label>
          <select id="filter-status" v-model="statusFilter" class="select-control">
            <option value="all">Все статусы</option>
            <option value="new">Новая</option>
            <option value="assigned">Назначена</option>
            <option value="in_progress">В работе</option>
            <option value="waiting">Ожидание</option>
            <option value="resolved">Решена</option>
            <option value="closed">Закрыта</option>
          </select>
        </div>

        <div>
          <label class="field-label" for="filter-priority">Приоритет</label>
          <select id="filter-priority" v-model="priorityFilter" class="select-control">
            <option value="all">Все приоритеты</option>
            <option value="critical">Критический</option>
            <option value="high">Высокий</option>
            <option value="normal">Обычный</option>
            <option value="low">Низкий</option>
          </select>
        </div>

        <template v-if="scenario === 'normal'">
          <div>
            <label class="field-label" for="filter-assign">Назначение</label>
            <select id="filter-assign" v-model="assignmentFilter" class="select-control">
              <option value="all">Все заявки</option>
              <option value="unassigned">Не назначены</option>
              <option value="mine">Мои заявки</option>
            </select>
          </div>

          <div>
            <label class="field-label" for="filter-sort">Сортировка</label>
            <select id="filter-sort" v-model="sortOrder" class="select-control">
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
              <option value="priority">По приоритету</option>
            </select>
          </div>
        </template>
      </div>

      <!-- 1.07 Loading -->
      <div v-if="scenario === 'loading'" class="card state-box">
        <p class="loading-caption">Загружаем заявки...</p>
        <div class="skeleton-list">
          <div v-for="n in 7" :key="n" class="skeleton-row">
            <span class="sk-dash w-12" />
            <span class="sk-dash w-12" />
            <span class="sk-dash w-24" />
          </div>
        </div>
      </div>

      <!-- 1.09 Error -->
      <div v-else-if="scenario === 'error'" class="card state-center">
        <div class="state-icon">!</div>
        <h3 class="state-title">Не удалось загрузить заявки</h3>
        <p class="state-muted">Сервис временно недоступен. Попробуйте ещё раз.</p>
        <button type="button" class="btn-primary" @click="navigateTo('/requests')">
          Повторить загрузку
        </button>
      </div>

      <!-- 1.08 Empty -->
      <div v-else-if="filteredRequests.length === 0" class="card state-center">
        <div class="state-icon">✉</div>
        <h3 class="state-title">Заявок пока нет</h3>
        <p class="state-muted">Обращения появятся здесь после создания.</p>
        <div class="empty-actions">
          <button type="button" class="btn-primary" @click="isCreateModalOpen = true">Создать заявку</button>
          <button v-if="scenario !== 'empty'" type="button" class="btn-secondary" @click="resetFilters">Сбросить фильтры</button>
        </div>
      </div>

      <!-- 1.04 Список с пагинацией -->
      <template v-else>
        <RequestsTable :items="paginatedRequests" />

        <div class="pagination-bar">
          <span class="page-info">{{ rangeText }}</span>
          <div class="page-controls">
            <button
              type="button"
              class="btn-secondary btn-xs"
              :disabled="currentPage === 1"
              @click="currentPage--"
            >
              Назад
            </button>
            <button
              v-for="page in totalPages"
              :key="page"
              type="button"
              class="btn-secondary btn-xs"
              :class="{ 'active-page': currentPage === page }"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button
              type="button"
              class="btn-secondary btn-xs"
              :disabled="currentPage >= totalPages"
              @click="currentPage++"
            >
              Далее
            </button>
          </div>
        </div>
      </template>
    </section>

    <CreateRequestModal v-if="isCreateModalOpen" @close="isCreateModalOpen = false" />
  </div>
</template>

<style scoped>
.top-block { margin-bottom: 28px; }
.page-title { font-size: 32px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 8px; }
.page-subtitle { color: var(--text-muted); font-size: 14px; }
.section-title { font-size: 20px; font-weight: 700; margin-bottom: 16px; }
.section-action { margin-bottom: 22px; }

.filters-bar { display: grid; grid-template-columns: 2.5fr 1fr 1fr; gap: 16px; margin-bottom: 22px; }
.filters-bar.filters-5 { grid-template-columns: 1.55fr 1fr 1fr 1fr 1fr; }

.loading-caption { text-align: center; font-size: 13px; color: var(--text-muted); margin-bottom: 16px; }
.skeleton-list { display: flex; flex-direction: column; gap: 10px; }
.skeleton-row {
  height: 44px; border-radius: 8px; padding: 0 18px;
  display: flex; align-items: center; gap: 24px;
  background: linear-gradient(90deg, #2a254d 25%, #352f5b 50%, #2a254d 75%);
  background-size: 200% 100%; animation: shimmer 1.4s infinite;
}
.sk-dash { height: 2px; background: rgba(255, 255, 255, 0.25); border-radius: 2px; }
.w-12 { width: 12px; }
.w-24 { width: 24px; margin-left: 24px; }
@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

.state-center { text-align: center; padding: 64px 24px; display: flex; flex-direction: column; align-items: center; gap: 10px; }
.state-icon {
  width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--border-color);
  display: inline-flex; align-items: center; justify-content: center; color: var(--text-muted); margin-bottom: 4px;
}
.state-title { font-size: 18px; }
.state-muted { font-size: 14px; color: var(--text-muted); margin-bottom: 8px; }
.empty-actions { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; }

.pagination-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
.page-info { font-size: 12px; color: var(--text-dim); }
.page-controls { display: flex; gap: 8px; }
.btn-xs { padding: 7px 14px; font-size: 13px; border-radius: 8px; }
.active-page { border-color: #6366f1; background: #2c2752; }

@media (max-width: 900px) {
  .filters-bar, .filters-bar.filters-5 { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 600px) {
  .page-title { font-size: 26px; }
  .section-action .btn-primary { width: 100%; }
  .filters-bar, .filters-bar.filters-5 { grid-template-columns: 1fr; }
  .pagination-bar { flex-direction: column; align-items: stretch; }
  .page-controls { justify-content: space-between; }
}

</style>
