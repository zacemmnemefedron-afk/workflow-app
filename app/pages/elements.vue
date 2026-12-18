<template>
  <div class="elements-page">
    <h1 class="page-title">Состояния элементов интерфейса</h1>

    <!-- Кнопки -->
    <section class="ui-section">
      <div class="states-grid">
        <div class="col-head">Default</div>
        <div class="col-head">Hover</div>
        <div class="col-head">Focus</div>
        <div class="col-head">Disabled</div>

        <!-- Primary -->
        <button type="button" class="btn-primary full">Сохранить</button>
        <button type="button" class="btn-primary full is-hovered">Сохранить</button>
        <button type="button" class="btn-primary full is-focused-demo">Сохранить</button>
        <button type="button" class="btn-primary full" disabled>Сохранить</button>

        <!-- Secondary -->
        <button type="button" class="btn-secondary full">Сохранить</button>
        <button type="button" class="btn-secondary full is-hovered">Сохранить</button>
        <button type="button" class="btn-secondary full is-focused-demo">Сохранить</button>
        <button type="button" class="btn-secondary full" disabled>Сохранить</button>

        <!-- Ghost -->
        <button type="button" class="btn-ghost full">Сохранить</button>
        <button type="button" class="btn-ghost full is-hovered">Сохранить</button>
        <button type="button" class="btn-ghost full is-focused-demo">Сохранить</button>
        <button type="button" class="btn-ghost full" disabled>Сохранить</button>
      </div>
    </section>

    <!-- Поля ввода -->
    <section class="ui-section">
      <h2 class="section-title">Поля ввода</h2>
      <div class="states-grid">
        <div>
          <label class="field-label">Электронная почта</label>
          <input type="email" class="input-control" value="0000@mail.demo" readonly>
        </div>
        <div>
          <label class="field-label">Электронная почта</label>
          <input type="email" class="input-control input-hovered" value="0000@mail.demo" readonly>
        </div>
        <div>
          <label class="field-label">Электронная почта</label>
          <input type="email" class="input-control input-focused-demo" value="0000@mail.demo" readonly>
        </div>
        <div>
          <label class="field-label">Электронная почта</label>
          <input type="email" class="input-control" value="0000@mail.demo" disabled>
        </div>
      </div>

      <div class="error-field-box">
        <label class="field-label">Электронная почта</label>
        <input type="email" class="input-control input-error" value="wrong-address" readonly>
        <p class="error-hint">Введите корректный адрес электронной почты.</p>
      </div>
    </section>

    <!-- Ссылки и кнопки с иконкой -->
    <section class="ui-section">
      <h2 class="section-title">Ссылки и кнопки с иконкой</h2>
      <div class="states-grid links-row">
        <div><a href="#default" class="demo-link" @click.prevent>Заявки</a></div>
        <div><a href="#hover" class="demo-link is-hovered" @click.prevent>Заявки</a></div>
        <div><a href="#focus" class="demo-link nav-focused-demo" @click.prevent>Заявки</a></div>
        <div><span class="demo-link is-disabled">Заявки</span></div>
      </div>

      <div class="avatars-row">
        <span class="demo-avatar">ББ</span>
        <span class="demo-avatar is-hovered">ББ</span>
        <span class="demo-avatar avatar-focused-demo">ББ</span>
        <span class="demo-avatar is-disabled">ББ</span>
      </div>
    </section>
  </div>
</template>

<style scoped>
.elements-page { display: flex; flex-direction: column; gap: 36px; }
.page-title { font-size: 32px; font-weight: 700; }
.section-title { font-size: 20px; font-weight: 700; margin-bottom: 18px; }

.states-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px 20px;
  align-items: center;
}
.col-head { font-size: 13px; font-weight: 600; color: var(--text-main); }
.full { width: 100%; }

.error-field-box { max-width: 560px; margin-top: 22px; }

.links-row { margin-bottom: 24px; }
.demo-link { font-size: 14px; color: var(--text-main); padding: 6px 12px; display: inline-block; border-radius: 6px; }
.demo-link.is-hovered { color: #c4b5fd; }
.demo-link.nav-focused-demo { width: 100%; border: 1px solid #a78bfa; padding: 8px 14px; }
.demo-link.is-disabled { opacity: 0.4; cursor: not-allowed; }

.avatars-row { display: flex; gap: 16px; align-items: center; }
.demo-avatar {
  width: 34px; height: 34px; border-radius: 50%; background: #221e3f;
  border: 1px solid var(--border-color); display: inline-flex; align-items: center;
  justify-content: center; font-size: 12px; font-weight: 600; color: #a5b4fc;
}
.demo-avatar.is-hovered { background: #2f2957; }
.demo-avatar.is-disabled { opacity: 0.4; }

@media (max-width: 768px) {
  .states-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 480px) {
  .states-grid { grid-template-columns: 1fr; }
}
</style>
