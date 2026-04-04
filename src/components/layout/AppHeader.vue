<script setup>
import { computed } from 'vue';
import { useUiStore } from '@/stores/ui';

const ui = useUiStore();

const initials = 'KA';

const themeLabel = computed(() => (ui.theme === 'dark' ? 'Modo claro' : 'Modo escuro'));
</script>

<template>
  <header class="header">
    <div class="header__left">
      <button
        type="button"
        class="header__icon-btn header__only-mobile"
        aria-label="Abrir menu"
        @click="ui.openMobileNav"
      >
        <span class="header__hamburger" />
      </button>
      <button
        type="button"
        class="header__icon-btn header__only-desktop"
        :aria-label="ui.sidebarCollapsed ? 'Expandir menu' : 'Recolher menu'"
        @click="ui.toggleSidebar"
      >
        <span class="header__panel-icon" />
      </button>
      <div>
        <p class="header__eyebrow">Operações</p>
        <h1 class="header__title">Painel de delivery</h1>
      </div>
    </div>

    <div class="header__right">
      <button type="button" class="header__theme" :aria-label="themeLabel" @click="ui.toggleTheme">
        <span v-if="ui.theme === 'dark'" class="header__sun" aria-hidden="true" />
        <span v-else class="header__moon" aria-hidden="true" />
        <span class="header__theme-text">{{ ui.theme === 'dark' ? 'Claro' : 'Escuro' }}</span>
      </button>

      <div class="header__user" role="group" aria-label="Usuário">
        <div class="header__avatar" aria-hidden="true">{{ initials }}</div>
        <div class="header__user-text">
          <span class="header__user-name">Admin Operações</span>
          <span class="header__user-role">Fleet & Delivery</span>
        </div>
      </div>
    </div>
  </header>
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-xl);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
  position: sticky;
  top: 0;
  z-index: 50;
}

.header__left,
.header__right {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  min-width: 0;
}

.header__eyebrow {
  margin: 0;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-text-muted);
}

.header__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.header__icon-btn {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg-muted);
  cursor: pointer;
  display: grid;
  place-items: center;
  transition: background 0.15s ease;

  &:hover {
    background: var(--color-bg-elevated);
  }
}

.header__only-mobile {
  display: none;
  @media (max-width: 960px) {
    display: grid;
  }
}

.header__only-desktop {
  display: grid;
  @media (max-width: 960px) {
    display: none;
  }
}

.header__hamburger {
  width: 18px;
  height: 2px;
  background: var(--color-text);
  border-radius: 2px;
  box-shadow: 0 -6px 0 var(--color-text), 0 6px 0 var(--color-text);
}

.header__panel-icon {
  width: 14px;
  height: 14px;
  border: 2px solid var(--color-text);
  border-radius: 3px;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    left: 3px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: var(--color-text);
  }
}

.header__theme {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  background: var(--color-bg-muted);
  color: var(--color-text);
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 500;

  &:hover {
    border-color: var(--color-accent);
  }
}

.header__sun,
.header__moon {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid currentColor;
}

.header__moon {
  box-shadow: inset -4px -2px 0 0 currentColor;
}

.header__sun {
  background: radial-gradient(circle at 30% 30%, transparent 40%, currentColor 41%);
}

.header__theme-text {
  @media (max-width: 600px) {
    display: none;
  }
}

.header__user {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 6px 10px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-bg-muted);
}

.header__avatar {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--color-accent), #6366f1);
  color: #fff;
  font-size: 0.8rem;
  font-weight: 700;
  display: grid;
  place-items: center;
}

.header__user-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.header__user-name {
  font-size: 0.875rem;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header__user-role {
  font-size: 0.75rem;
  color: var(--color-text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
