<script setup>
import { computed, watch } from 'vue';
import { useUiStore } from '@/stores/ui';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import AppHeader from '@/components/layout/AppHeader.vue';
import ToastStack from '@/components/ui/ToastStack.vue';

const ui = useUiStore();

const rootClass = computed(() => ({
  'app--sidebar-collapsed': ui.sidebarCollapsed,
}));

watch(
  () => ui.theme,
  (t) => {
    document.documentElement.dataset.theme = t;
  },
  { immediate: true },
);
</script>

<template>
  <div id="app-root" class="app" :class="rootClass" :data-theme="ui.theme">
    <AppSidebar />
    <div class="app__main">
      <AppHeader />
      <main class="app__content">
        <router-view v-slot="{ Component }">
          <transition name="fade-route" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
    <ToastStack />
  </div>
</template>

<style lang="scss" scoped>
.app {
  min-height: 100vh;
  display: flex;
  background: var(--color-bg-root);
  color: var(--color-text);
}

.app__main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  margin-left: var(--sidebar-width);
  transition: margin-left 0.22s ease;

  .app--sidebar-collapsed & {
    margin-left: var(--sidebar-width-collapsed);
  }
}

.app__content {
  flex: 1;
  padding: var(--space-lg) var(--space-xl);
  max-width: 1440px;
  width: 100%; fef
  margin: 0 auto;
}

.fade-route-enter-active,
.fade-route-leave-active {
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.fade-route-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
.fade-route-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (max-width: 960px) {
  .app__main {
    margin-left: 0;
  }
}
</style>
