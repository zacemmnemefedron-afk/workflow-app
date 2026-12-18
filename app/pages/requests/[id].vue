<script setup lang="ts">
const route = useRoute()
const id = String(route.params.id)
const { getRequestById, addComment } = useRequests()

const request = getRequestById(id)
const commentText = ref('')

if (!request.value) {
  throw createError({ statusCode: 404, statusMessage: 'Заявка не найдена', fatal: true })
}

const submitComment = () => {
  if (!commentText.value.trim()) return
  addComment(id, commentText.value)
  commentText.value = ''
}
</script>

<template>
  <div v-if="request">
    <NuxtLink to="/requests" class="back-link">← К списку заявок</NuxtLink>

    <h1 class="req-title">{{ request.title }}</h1>
    <p class="req-meta">{{ request.number }} · Создана {{ request.createdAt }}</p>

    <div class="req-badges">
      <StatusBadge :status="request.status" />
      <PriorityIndicator :priority="request.priority" />
    </div>

    <div class="details-grid">
      <div class="main-col">
        <div class="card">
          <h2 class="block-title">Описание проблемы</h2>
          <p class="block-text">{{ request.description }}</p>
        </div>

        <div class="card">
          <h2 class="block-title">Комментарии · {{ request.comments.length }}</h2>

          <div v-if="request.comments.length" class="comments-list">
            <div v-for="comment in request.comments" :key="comment.id" class="comment-item">
              <div class="comment-head">{{ comment.author }} · {{ comment.time }}</div>
              <p class="comment-body">{{ comment.text }}</p>
            </div>
          </div>

          <form class="comment-form" @submit.prevent="submitComment">
            <label class="field-label" for="new-comment">Ваш комментарий</label>
            <textarea
              id="new-comment"
              v-model="commentText"
              rows="4"
              class="textarea-control"
              placeholder="Напишите сообщение..."
            />
            <div>
              <button type="submit" class="btn-secondary" :disabled="!commentText.trim()">
                Отправить комментарий
              </button>
            </div>
          </form>
        </div>

        <div class="card">
          <h2 class="block-title">История заявки</h2>
          <ul class="timeline-list">
            <li v-for="event in request.timeline" :key="event.id" class="timeline-item">
              <span class="tl-time">{{ event.time }}</span> — {{ event.description }}
            </li>
          </ul>
        </div>
      </div>

      <aside class="card side-col">
        <h2 class="block-title">Параметры</h2>

        <div class="param-group">
          <span class="param-label">Клиент</span>
          <div class="param-val">{{ request.client }}</div>
        </div>

        <div class="param-group">
          <span class="param-label">Категория</span>
          <div class="param-val">{{ request.category }}</div>
        </div>

        <div class="param-group">
          <label class="field-label" for="param-assignee">Исполнитель</label>
          <select id="param-assignee" v-model="request.assignee" class="select-control">
            <option :value="null">Не назначен</option>
            <option value="Брунгильда Б.">Брунгильда Б.</option>
            <option value="Олег С.">Олег С.</option>
            <option value="Анна Кузнецова">Анна Кузнецова</option>
          </select>
        </div>

        <div class="param-group">
          <label class="field-label" for="param-priority">Приоритет</label>
          <select id="param-priority" v-model="request.priority" class="select-control">
            <option value="low">Низкий</option>
            <option value="normal">Обычный</option>
            <option value="high">Высокий</option>
            <option value="critical">Критический</option>
          </select>
        </div>

        <div class="param-group">
          <span class="param-label">Срок решения</span>
          <div class="param-val">{{ request.deadline }}</div>
        </div>

        <button
          type="button"
          class="btn-primary full-btn"
          @click="request.assignee = 'Анна Кузнецова'; request.status = 'assigned'"
        >
          Назначить исполнителя
        </button>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.back-link {
  display: inline-block;
  font-size: 13px;
  color: #60a5fa;
  margin-bottom: 16px;
}
.req-title {
  font-size: 30px;
  font-weight: 700;
  margin-bottom: 6px;
}
.req-meta {
  font-size: 13px;
  color: var(--text-dim);
  margin-bottom: 14px;
}
.req-badges {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 28px;
}
.details-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  align-items: start;
}
.main-col {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.block-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 14px;
}
.block-text {
  font-size: 14px;
  color: var(--text-muted);
}
.comments-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}
.comment-head {
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 4px;
}
.comment-body {
  font-size: 14px;
}
.comment-form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.timeline-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.timeline-item {
  font-size: 13px;
  color: var(--text-muted);
}
.tl-time {
  color: var(--text-dim);
}
.side-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.param-label {
  display: block;
  font-size: 12px;
  color: var(--text-dim);
  margin-bottom: 4px;
}
.param-val {
  font-size: 14px;
  font-weight: 500;
}
.full-btn {
  width: 100%;
  margin-top: 6px;
}
@media (max-width: 900px) {
  .details-grid {
    grid-template-columns: 1.25fr 1fr;
    gap: 16px;
  }
}

@media (max-width: 640px) {
  .req-title { font-size: 24px; }
  .details-grid {
    grid-template-columns: 1fr;
  }
  .comment-form .btn-secondary {
    width: 100%;
  }
}
 {
  .details-grid {
    grid-template-columns: 1fr;
  }
}
</style>
