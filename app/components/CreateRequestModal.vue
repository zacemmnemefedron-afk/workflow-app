<script setup lang="ts">
import type { RequestPriority } from '~/types/workflow'

const emit = defineEmits<{ close: [] }>()
const { createRequest } = useRequests()

const title = ref('')
const client = ref('АО «Вектор»')
const category = ref('Доступ и учётные записи')
const priority = ref<RequestPriority>('normal')
const description = ref('')
const titleInputRef = ref<HTMLInputElement | null>(null)

onMounted(() => {
  titleInputRef.value?.focus()
})

const handleSubmit = () => {
  if (!title.value.trim()) return
  createRequest({
    title: title.value.trim(),
    client: client.value,
    category: category.value,
    priority: priority.value,
    description: description.value
  })
  emit('close')
}
</script>

<template>
  <div
    class="modal-backdrop"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    @click.self="emit('close')"
    @keydown.esc="emit('close')"
  >
    <div class="card modal-card">
      <div class="modal-header">
        <h2 id="modal-title">Новая заявка</h2>
        <button type="button" class="close-btn" aria-label="Закрыть окно" @click="emit('close')">✕</button>
      </div>

      <form class="modal-form" @submit.prevent="handleSubmit">
        <div>
          <label class="field-label" for="req-title">Тема заявки *</label>
          <input
            id="req-title"
            ref="titleInputRef"
            v-model="title"
            type="text"
            class="input-control"
            placeholder="Например: Не работает выгрузка счетов"
            required
          >
        </div>

        <div class="modal-row">
          <div>
            <label class="field-label" for="req-client">Клиент</label>
            <select id="req-client" v-model="client" class="select-control">
              <option>АО «Вектор»</option>
              <option>ООО «Сфера»</option>
              <option>ООО «Пульс»</option>
            </select>
          </div>
          <div>
            <label class="field-label" for="req-prio">Приоритет</label>
            <select id="req-prio" v-model="priority" class="select-control">
              <option value="low">Низкий</option>
              <option value="normal">Обычный</option>
              <option value="high">Высокий</option>
              <option value="critical">Критический</option>
            </select>
          </div>
        </div>

        <div>
          <label class="field-label" for="req-desc">Описание проблемы</label>
          <textarea
            id="req-desc"
            v-model="description"
            rows="3"
            class="textarea-control"
            placeholder="Опишите детали обращения..."
          />
        </div>

        <div class="modal-actions">
          <button type="button" class="btn-secondary" @click="emit('close')">Отмена</button>
          <button type="submit" class="btn-primary" :disabled="!title.trim()">Создать заявку</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(10, 8, 22, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}
.modal-card {
  width: 100%;
  max-width: 500px;
}
.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.close-btn {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 18px;
  cursor: pointer;
  padding: 4px 8px;
}
.modal-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.modal-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}
@media (max-width: 480px) {
  .modal-row {
    grid-template-columns: 1fr;
  }
}
</style>

