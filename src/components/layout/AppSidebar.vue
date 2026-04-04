<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useUiStore } from '@/stores/ui';

const ui = useUiStore();
const route = useRoute();
const router = useRouter();

const nav = [
  { label: 'Visão geral', to: { name: 'dashboard' } },
  { label: 'Pedidos', to: { name: 'dashboard', hash: '#pedidos' } },
];

const active = computed(() => (item) => {
  if (item.to.hash) return route.hash === '#pedidos';
  return route.name === 'dashboard' && route.hash !== '#pedidos';
});

function navigate(item) {
  router.push(item.to);
  if (typeof window !== 'undefined' && window.innerWidth < 960) {
    ui.closeMobileNav();
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="ui.mobileNavOpen"
      class="sidebar-backdrop"
      aria-hidden="true"
      @click="ui.closeMobileNav"
    />
  </Teleport>

  <aside
    class="sidebar"
    :class="{
      'sidebar--collapsed': ui.sidebarCollapsed,
      'sidebar--open-mobile': ui.mobileNavOpen,
    }"
  >
    <div class="sidebar__brand">
      <span class="sidebar__logo" aria-hidden="true">◆</span>
      <div v-if="!ui.sidebarCollapsed" class="sidebar__titles">
        <span class="sidebar__name">Delivery Ops</span>
        <span class="sidebar__badge">SaaS</span>
      </div>
    </div>

    <nav class="sidebar__nav" aria-label="Principal">
      <button
        v-for="item in nav"
        :key="item.label"
        type="button"
        class="sidebar__link"
        :class="{ 'is-active': active(item) }"
        @click="navigate(item)"
      >
        <span class="sidebar__dot" />
        <span v-if="!ui.sidebarCollapsed" class="sidebar__label">{{ item.label }}</span>
      </button>
    </nav>

    <div class="sidebar__footer">
      <p v-if="!ui.sidebarCollapsed" class="sidebar__hint">Atualização em tempo real</p>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.sidebar-backdrop {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  z-index: 90;

  @media (max-width: 960px) {
    display: block;
  }
}

.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  width: var(--sidebar-width);
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: var(--space-md);
  background: var(--color-bg-elevated);
  border-right: 1px solid var(--color-border);
  box-shadow: var(--shadow-sm);
  transition: width 0.22s ease, transform 0.22s ease;

  &--collapsed {
    width: var(--sidebar-width-collapsed);
  }

  @media (max-width: 960px) {
    transform: translateX(-100%);
    width: min(280px, 86vw);

    &--open-mobile {
      transform: translateX(0);
    }

    &--collapsed {
      width: min(280px, 86vw);
    }
  }
}

.sidebar__brand {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  padding: var(--space-sm);
}

.sidebar__logo {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: linear-gradient(135deg, var(--color-accent), #7c3aed);
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 18px;
  flex-shrink: 0;
}

.sidebar__titles {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.sidebar__name {
  font-weight: 700;
  font-size: 1rem;
  letter-spacing: -0.02em;
}

.sidebar__badge {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-text-muted);
}

.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  flex: 1;
}

.sidebar__link {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  text-align: left;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: var(--color-bg-muted);
    color: var(--color-text);
  }

  &.is-active {
    background: var(--color-accent-soft);
    color: var(--color-accent);
    font-weight: 600;
  }
}

.sidebar__dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: currentColor;
  flex-shrink: 0;
}

.sidebar__label {
  font-size: 0.9375rem;
}

.sidebar__footer {
  padding: var(--space-sm);
}

.sidebar__hint {
  margin: 0;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  line-height: 1.4;
}
</style>
