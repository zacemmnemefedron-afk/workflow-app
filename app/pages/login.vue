<script setup lang="ts">
definePageMeta({ layout: 'public' })

const email = ref('0000@mail.demo')
const password = ref('••••••••••')
const emailError = ref('')

const handleLogin = () => {
  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
  if (!isValidEmail) {
    emailError.value = 'Введите корректный адрес электронной почты.'
    return
  }
  emailError.value = ''
  navigateTo('/dashboard')
}
</script>

<template>
  <div class="login-wrapper">
    <div class="card login-card">
      <h1 class="login-title">С возвращением</h1>
      <p class="login-subtitle">Войдите для работы с заявками</p>

      <form class="login-form" novalidate @submit.prevent="handleLogin">
        <div>
          <label class="field-label" for="email">Электронная почта</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="input-control"
            :class="{ 'input-error': emailError }"
            @input="emailError = ''"
          >
          <p v-if="emailError" class="error-hint">{{ emailError }}</p>
        </div>

        <div>
          <label class="field-label" for="password">Пароль</label>
          <input id="password" v-model="password" type="password" class="input-control">
        </div>

        <div>
          <button type="submit" class="btn-primary login-btn">Войти</button>
        </div>
      </form>

      <p class="register-hint">
        Нет аккаунта? <NuxtLink to="/dashboard" class="link-accent">Зарегистрироваться</NuxtLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.login-wrapper { flex: 1; display: flex; align-items: center; justify-content: center; padding: 24px 16px; }
.login-card { width: 100%; max-width: 420px; padding: 32px; }
.login-title { font-size: 26px; font-weight: 700; margin-bottom: 6px; }
.login-subtitle { font-size: 14px; color: var(--text-muted); margin-bottom: 24px; }
.login-form { display: flex; flex-direction: column; gap: 18px; }
.register-hint { margin-top: 20px; font-size: 13px; color: var(--text-muted); }
.link-accent { color: #a78bfa; }
.link-accent:hover { text-decoration: underline; }

@media (max-width: 600px) {
  .login-card { padding: 24px 18px; }
  .login-btn { width: 100%; }
}
</style>
