<script setup lang="ts">
const handleBack = () => clearError({ redirect: '/requests' })
</script>

<template>
  <div class="error-page">
    <div class="error-box">
      <div class="error-code">404</div>
      <h1 class="error-title">Страница не найдена</h1>
      <p class="error-desc">Проверьте адрес или вернитесь к заявкам.</p>
      <button type="button" class="btn-primary" @click="handleBack">
        Вернуться к заявкам
      </button>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  background: var(--bg-page);
  color: var(--text-main);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  text-align: center;
}
.error-code {
  font-size: 48px;
  font-weight: 800;
  color: #38bdf8;
  margin-bottom: 8px;
}
.error-title {
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 10px;
}
.error-desc {
  color: var(--text-muted);
  font-size: 14px;
  margin-bottom: 24px;
}
</style>
