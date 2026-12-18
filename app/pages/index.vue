<script setup lang="ts">
definePageMeta({ layout: 'public' })
</script>

<template>
  <div class="container landing">
    <section class="hero">
      <div class="hero-content">
        <div class="eyebrow">ЗАЯВКИ · КОМАНДА · РЕЗУЛЬТАТ</div>
        <h1 class="hero-title">Поддержка, в которой ничего не теряется</h1>
        <p class="hero-subtitle">
          От первого обращения до решения — управляйте заявками, назначайте исполнителей и держите сроки под контролем.
        </p>
        <NuxtLink to="/login" class="btn-primary hero-cta">Начать работу</NuxtLink>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <img src="/logo.png" alt="" class="hero-logo-img">
      </div>
    </section>

    <section id="steps" class="grid-cards steps-grid">
      <div class="card step-card">
        <span class="step-num">01</span> Создайте заявку
      </div>
      <div class="card step-card">
        <span class="step-num">02</span> Назначьте исполнителя
      </div>
      <div class="card step-card">
        <span class="step-num">03</span> Подтвердите решение
      </div>
    </section>

    <section id="features" class="features-section">
      <h2 class="section-heading">Одна система для всей команды</h2>
      <div class="grid-cards">
        <div class="card feature-card">
          <h3 class="feature-title">Все обращения рядом</h3>
          <p class="feature-desc">Статусы, приоритеты и история общения.</p>
        </div>
        <div class="card feature-card">
          <h3 class="feature-title">Понятная ответственность</h3>
          <p class="feature-desc">У каждой заявки есть исполнитель.</p>
        </div>
        <div class="card feature-card">
          <h3 class="feature-title">Контроль сроков</h3>
          <p class="feature-desc">Сроки реакции и решения всегда видны.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.landing {
  padding-top: 64px;
  padding-bottom: 80px;
}
.hero {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 32px;
  margin-bottom: 64px;
}
.eyebrow {
  font-size: 11px;
  letter-spacing: 0.08em;
  color: var(--text-muted);
  margin-bottom: 16px;
}
.hero-title {
  font-size: clamp(34px, 4.5vw, 48px);
  font-weight: 800;
  line-height: 1.14;
  max-width: 460px;
  margin-bottom: 20px;
}
.hero-subtitle {
  color: var(--text-muted);
  font-size: 14px;
  line-height: 1.6;
  max-width: 480px;
  margin-bottom: 28px;
}
.hero-cta {
  border-radius: 6px;
  padding: 11px 24px;
}
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
}
.hero-logo-img {
  width: 265px;
  height: auto;
  display: block;
  object-fit: contain;
}
.grid-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.steps-grid {
  margin-bottom: 64px;
}
.step-card {
  border-radius: 4px;
  padding: 26px 24px;
  font-weight: 600;
  font-size: 15px;
}
.step-num {
  color: #818cf8;
  margin-right: 8px;
}
.section-heading {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 24px;
}
.feature-card {
  border-radius: 4px;
  padding: 28px 24px 36px;
}
.feature-title {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 10px;
}
.feature-desc {
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
}

@media (max-width: 900px) {
  .landing {
    padding-top: 32px;
  }
  .hero {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .hero-logo-img {
    width: 220px;
  }
  .grid-cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .landing {
    padding-top: 20px;
    padding-bottom: 40px;
  }
  .hero-cta {
    width: 100%;
  }
  .hero-logo-img {
    width: 170px;
  }
  .grid-cards {
    grid-template-columns: 1fr;
  }
}
</style>






