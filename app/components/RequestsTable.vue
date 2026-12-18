<script setup lang="ts">
import type { RequestItem } from '~/types/workflow'

defineProps<{ items: RequestItem[] }>()
const { listDensity } = useRequests()
</script>

<template>
  <div class="table-wrapper" :class="{ compact: listDensity === 'compact' }">
    <!-- Десктоп и Планшет (768px+) -->
    <table class="wf-table">
      <thead>
        <tr>
          <th>Номер</th>
          <th>Заявка</th>
          <th class="col-hide-tablet">Клиент</th>
          <th class="col-hide-tablet">Исполнитель</th>
          <th>Статус</th>
          <th>Приоритет</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="item in items"
          :key="item.id"
          tabindex="0"
          role="link"
          @click="navigateTo(`/requests/${item.id}`)"
          @keydown.enter="navigateTo(`/requests/${item.id}`)"
        >
          <td class="col-num">{{ item.number }}</td>
          <td class="col-title">{{ item.title }}</td>
          <td class="col-muted col-hide-tablet">{{ item.client }}</td>
          <td class="col-muted col-hide-tablet">{{ item.assignee || 'Не назначен' }}</td>
          <td><StatusBadge :status="item.status" /></td>
          <td><PriorityIndicator :priority="item.priority" /></td>
        </tr>
      </tbody>
    </table>

    <!-- Телефон (360px) -->
    <div class="mobile-cards-list">
      <div
        v-for="item in items"
        :key="item.id"
        class="mobile-req-item"
        tabindex="0"
        role="link"
        @click="navigateTo(`/requests/${item.id}`)"
        @keydown.enter="navigateTo(`/requests/${item.id}`)"
      >
        <div class="m-num">{{ item.number }}</div>
        <div class="m-title">{{ item.title }}</div>
        <div class="m-sub">{{ item.client }} · {{ item.assignee || 'Не назначен' }}</div>
        <div class="m-badges">
          <StatusBadge :status="item.status" />
          <PriorityIndicator :priority="item.priority" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.table-wrapper {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}
.wf-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}
th {
  font-size: 12px;
  font-weight: 500;
  color: var(--text-dim);
  padding: 14px 20px;
  border-bottom: 1px solid var(--border-color);
}
td {
  padding: 16px 20px;
  font-size: 14px;
  border-bottom: 1px solid rgba(53, 47, 91, 0.55);
}
.compact td {
  padding: 10px 20px;
}
tbody tr:last-child td {
  border-bottom: none;
}
tbody tr {
  cursor: pointer;
}
tbody tr:hover {
  background: var(--bg-card-hover);
}
.col-num {
  color: var(--text-dim);
  font-variant-numeric: tabular-nums;
}
.col-title {
  font-weight: 500;
}
.col-muted {
  color: var(--text-muted);
}
.mobile-cards-list {
  display: none;
}

/* Планшет 768px: оставляем Номер, Заявка, Статус, Приоритет */
@media (max-width: 900px) {
  .col-hide-tablet {
    display: none;
  }
  th, td {
    padding: 14px 16px;
  }
}

/* Телефон 360px: вертикальные карточки как на макетах 1.03 и 1.04 */
@media (max-width: 600px) {
  .wf-table {
    display: none;
  }
  .mobile-cards-list {
    display: flex;
    flex-direction: column;
  }
  .mobile-req-item {
    padding: 16px;
    border-bottom: 1px solid rgba(53, 47, 91, 0.55);
    cursor: pointer;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .mobile-req-item:last-child {
    border-bottom: none;
  }
  .mobile-req-item:hover {
    background: var(--bg-card-hover);
  }
  .m-num {
    font-size: 12px;
    color: var(--text-dim);
  }
  .m-title {
    font-size: 15px;
    font-weight: 600;
  }
  .m-sub {
    font-size: 12px;
    color: var(--text-muted);
    margin-bottom: 4px;
  }
  .m-badges {
    display: flex;
    align-items: center;
    gap: 12px;
  }
}
</style>

