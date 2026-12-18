<script setup lang="ts">
const { listDensity } = useRequests()

const userName = ref('Анна Кузнецова')
const userEmail = ref('0000@mail.demo')
const savedMessage = ref(false)

const saveProfile = () => {
  savedMessage.value = true
  setTimeout(() => {
    savedMessage.value = false
  }, 2500)
}
</script>

<template>
  <div class="profile-page">
    <h1 class="page-title">Профиль</h1>
    <p class="page-subtitle">Ваши данные и настройки интерфейса</p>

    <div class="card profile-card">
      <div class="profile-avatar">АК</div>

      <form class="profile-form" @submit.prevent="saveProfile">
        <div class="field-narrow">
          <label class="field-label" for="prof-name">Имя</label>
          <input id="prof-name" v-model="userName" type="text" class="input-control">
        </div>

        <div class="field-narrow">
          <label class="field-label" for="prof-email">Электронная почта</label>
          <input id="prof-email" v-model="userEmail" type="email" class="input-control">
        </div>

        <p class="role-text">Роль: оператор</p>

        <div class="save-row">
          <button type="submit" class="btn-primary">Сохранить изменения</button>
          <span v-if="savedMessage" class="saved-badge">Изменения сохранены</span>
        </div>
      </form>
    </div>

    <div class="card profile-card">
      <h2 class="card-heading">Настройки интерфейса</h2>
      <div class="field-narrow">
        <label class="field-label" for="density-select">Плотность списка</label>
        <select id="density-select" v-model="listDensity" class="select-control">
          <option value="comfortable">Комфортная</option>
          <option value="compact">Компактная</option>
        </select>
      </div>
    </div>

    <div>
      <NuxtLink to="/login" class="btn-secondary">Выйти из аккаунта</NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.profile-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.page-title {
  font-size: 32px;
  font-weight: 700;
  margin-bottom: -12px;
}
.page-subtitle {
  color: var(--text-muted);
  font-size: 14px;
}
.profile-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #2f2957;
  border: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #c4b5fd;
  margin-bottom: 20px;
}
.profile-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.field-narrow {
  max-width: 440px;
}
.role-text {
  font-size: 13px;
  color: var(--text-dim);
}
.save-row {
  display: flex;
  align-items: center;
  gap: 14px;
}
.saved-badge {
  font-size: 13px;
  color: #6ee7b7;
}
.card-heading {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
}
@media (max-width: 600px) {
  .save-row {
    flex-direction: column;
    align-items: stretch;
  }
  .profile-page > div:last-child .btn-secondary {
    width: 100%;
  }
}

</style>
