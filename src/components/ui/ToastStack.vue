<script setup>
import { useUiStore } from '@/stores/ui';

const ui = useUiStore();
</script>

<template>
  <div class="toasts" role="status" aria-live="polite">
    <TransitionGroup name="toast">
      <div
        v-for="t in ui.toasts"
        :key="t.id"
        class="toast"
        :class="`toast--${t.type}`"
      >
        <span class="toast__msg">{{ t.message }}</span>
        <button type="button" class="toast__close" aria-label="Fechar" @click="ui.removeToast(t.id)">
          ×
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style lang="scss" scoped>
.toasts {
  position: fixed;
  right: var(--space-lg);
  bottom: var(--space-lg);
  z-index: 200;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  max-width: min(380px, calc(100vw - 32px));
  pointer-events: none;

  & > * {
    pointer-events: auto;
  }
}

.toast {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-sm);
  padding: 12px 14px;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-border);
  background: var(--color-bg-elevated);
  box-shadow: var(--shadow-md);
  font-size: 0.875rem;
}

.toast--success {
  border-color: rgba(16, 185, 129, 0.35);
}
.toast--error {
  border-color: rgba(220, 38, 38, 0.35);
}
.toast--info {
  border-color: rgba(37, 99, 235, 0.35);
}

.toast__msg {
  flex: 1;
  line-height: 1.4;
}

.toast__close {
  border: none;
  background: transparent;
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: 1.25rem;
  line-height: 1;
  padding: 0 0 0 8px;

  &:hover {
    color: var(--color-text);
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.22s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
