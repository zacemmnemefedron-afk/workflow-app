<script setup lang="ts">
const isMobileMenuOpen = ref(false)
</script>

<template>
  <div class="app-layout">
    <header class="app-header">
      <div class="container header-inner">
        <NuxtLink to="/dashboard" class="brand-logo">WorkFlow</NuxtLink>

        <nav class="app-nav" aria-label="Основная навигация">
          <NuxtLink to="/dashboard" class="nav-item desktop-link" active-class="active">Обзор</NuxtLink>
          <NuxtLink to="/requests" class="nav-item desktop-link" active-class="active">Заявки</NuxtLink>

          <button type="button" class="icon-btn" aria-label="Уведомления" title="Уведомления">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>

          <NuxtLink to="/profile" class="profile-chip" title="Профиль оператора">
            <span class="avatar avatar-btn">АК</span>
            <span class="role-label">Оператор</span>
          </NuxtLink>

          <button
            type="button"
            class="burger-btn"
            aria-label="Открыть меню"
            :aria-expanded="isMobileMenuOpen"
            @click="isMobileMenuOpen = !isMobileMenuOpen"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </nav>
      </div>

      <div v-if="isMobileMenuOpen" class="container mobile-drawer">
        <NuxtLink to="/dashboard" class="mobile-link" @click="isMobileMenuOpen = false">Обзор</NuxtLink>
        <NuxtLink to="/requests" class="mobile-link" @click="isMobileMenuOpen = false">Заявки</NuxtLink>
        <NuxtLink to="/profile" class="mobile-link" @click="isMobileMenuOpen = false">Профиль</NuxtLink>
      </div>
    </header>

    <main class="container app-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.app-layout { min-height: 100vh; padding-bottom: 56px; }
.app-header { padding: 20px 0; margin-bottom: 28px; }
.header-inner { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.brand-logo { font-size: 19px; font-weight: 700; letter-spacing: -0.01em; }
.app-nav { display: flex; align-items: center; gap: 20px; }
.nav-item { font-size: 14px; color: var(--text-muted); padding: 6px 8px; border-radius: 6px; }
.nav-item:hover, .nav-item.active { color: var(--text-main); }
.icon-btn, .burger-btn {
  background: transparent; border: none; color: var(--text-muted); cursor: pointer;
  padding: 6px; border-radius: 8px; display: inline-flex;
}
.icon-btn:hover, .burger-btn:hover { color: var(--text-main); background: var(--bg-card); }
.burger-btn { display: none; }
.profile-chip { display: inline-flex; align-items: center; gap: 10px; padding: 4px; border-radius: 999px; }
.profile-chip:hover { background: var(--bg-card); }
.avatar {
  width: 32px; height: 32px; border-radius: 50%; background: #262247;
  border: 1px solid var(--border-color); display: inline-flex; align-items: center;
  justify-content: center; font-size: 12px; font-weight: 600; color: #a5b4fc;
}
.role-label { font-size: 13px; color: var(--text-muted); }
.mobile-drawer {
  display: flex; flex-direction: column; gap: 10px; padding-top: 14px;
  margin-top: 14px; border-top: 1px solid rgba(53, 47, 91, 0.5);
}
.mobile-link { font-size: 14px; color: var(--text-muted); padding: 6px 0; }

/* Планшет 768px */
@media (max-width: 900px) {
  .role-label { display: none; }
  .app-nav { gap: 14px; }
}

/* Телефон 360px */
@media (max-width: 600px) {
  .desktop-link { display: none; }
  .burger-btn { display: inline-flex; }
  .app-nav { gap: 10px; }
}
</style>

