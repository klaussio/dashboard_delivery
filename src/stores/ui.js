import { defineStore } from 'pinia';
import { ref } from 'vue';

let toastSeq = 0;

export const useUiStore = defineStore('ui', () => {
  const theme = ref('light');
  const sidebarCollapsed = ref(false);
  const mobileNavOpen = ref(false);
  const toasts = ref([]);

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
    applyThemeToDocument();
  }

  function setTheme(value) {
    theme.value = value === 'dark' ? 'dark' : 'light';
    applyThemeToDocument();
  }

  function applyThemeToDocument() {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.theme = theme.value;
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value;
  }

  function openMobileNav() {
    mobileNavOpen.value = true;
  }

  function closeMobileNav() {
    mobileNavOpen.value = false;
  }

  function removeToast(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
  }

  function pushToast({ message, type = 'info', duration = 4200 }) {
    const id = ++toastSeq;
    toasts.value = [...toasts.value, { id, message, type, duration }];
    if (typeof window !== 'undefined') {
      window.setTimeout(() => removeToast(id), duration);
    }
    return id;
  }

  return {
    theme,
    sidebarCollapsed,
    mobileNavOpen,
    toasts,
    toggleTheme,
    setTheme,
    toggleSidebar,
    openMobileNav,
    closeMobileNav,
    pushToast,
    removeToast,
  };
}, {
  persist: {
    paths: ['theme', 'sidebarCollapsed'],
  },
});
