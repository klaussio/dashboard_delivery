<script setup>
import SkeletonBlock from '@/components/ui/SkeletonBlock.vue';
</script>

<template>
  <div class="chart-sk" aria-hidden="true">
    <SkeletonBlock height="20px" width="45%" rounded="8px" />
    <SkeletonBlock height="240px" width="100%" rounded="12px" class="chart-sk__area" />
  </div>
</template>

<style lang="scss" scoped>
.chart-sk {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  padding: var(--space-md) 0;
}

.chart-sk__area {
  display: block;
}
</style>
