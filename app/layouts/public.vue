<script setup lang="ts">
const route = useRoute()
const isLoginPage = computed(() => route.path === '/login')
const isMobileMenuOpen = ref(false)
</script>

<template>
  <div class="public-layout">
    <header class="public-header">
      <div class="container header-inner">
        <NuxtLink to="/" class="brand-logo">WorkFlow</NuxtLink>

        <nav v-if="!isLoginPage" class="public-nav" aria-label="Публичная навигация">
          <NuxtLink to="/" class="nav-link">Главная</NuxtLink>
          <a href="#steps" class="nav-link">Статьи</a>
          <a href="#features" class="nav-link">Помощь</a>
          <a href="#features" class="nav-link">FAQ</a>
          <NuxtLink to="/login" class="btn-secondary btn-sm">Войти</NuxtLink>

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

      <div v-if="!isLoginPage && isMobileMenuOpen" class="container mobile-drawer">
        <NuxtLink to="/" class="mobile-link" @click="isMobileMenuOpen = false">Главная</NuxtLink>
        <a href="#steps" class="mobile-link" @click="isMobileMenuOpen = false">Статьи</a>
        <a href="#features" class="mobile-link" @click="isMobileMenuOpen = false">Помощь</a>
        <a href="#features" class="mobile-link" @click="isMobileMenuOpen = false">FAQ</a>
      </div>
    </header>

    <main class="public-main">
      <slot />
    </main>

    <footer v-if="!isLoginPage" class="public-footer">
      <div class="container footer-inner">
        <span>WorkFlow © 2026</span>
        <div class="footer-links">
          <a href="#features">Помощь</a>
          <span>·</span>
          <a href="#features">FAQ</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.public-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.public-header {
  padding: 20px 0;
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.brand-logo {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.02em;
}
.public-nav {
  display: flex;
  align-items: center;
  gap: 24px;
}
.nav-link {
  font-size: 14px;
  color: var(--text-muted);
}
.nav-link:hover {
  color: var(--text-main);
}
.btn-sm {
  padding: 7px 16px;
}
.burger-btn {
  display: none;
  background: transparent;
  border: none;
  color: var(--text-muted);
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
}
.burger-btn:hover {
  color: var(--text-main);
  background: var(--bg-card);
}
.mobile-drawer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 14px;
  margin-top: 14px;
  border-top: 1px solid rgba(53, 47, 91, 0.5);
}
.mobile-link {
  font-size: 14px;
  color: var(--text-muted);
  padding: 6px 0;
}
.public-main {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.public-footer {
  padding: 28px 0;
  border-top: 1px solid rgba(53, 47, 91, 0.5);
  color: var(--text-dim);
  font-size: 13px;
}
.footer-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}
.footer-links {
  display: flex;
  gap: 8px;
}

@media (max-width: 900px) {
  .public-nav {
    gap: 16px;
  }
}

@media (max-width: 600px) {
  .public-nav {
    gap: 10px;
  }
  .public-nav .nav-link {
    display: none;
  }
  .burger-btn {
    display: inline-flex;
  }
  .footer-inner {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>

