<script setup>
import { ref, watch, onMounted, onBeforeUnmount, shallowRef } from 'vue';
import Chart from 'chart.js/auto';
import { useUiStore } from '@/stores/ui';

const props = defineProps({
  labels: { type: Array, default: () => [] },
  values: { type: Array, default: () => [] },
});

const ui = useUiStore();
const canvasRef = ref(null);
const chart = shallowRef(null);

function buildChart() {
  if (!canvasRef.value) return;
  chart.value?.destroy();

  const tick = ui.theme === 'dark' ? '#94a3b8' : '#64748b';
  const grid = ui.theme === 'dark' ? 'rgba(148, 163, 184, 0.15)' : 'rgba(100, 116, 139, 0.15)';

  chart.value = new Chart(canvasRef.value, {
    type: 'bar',
    data: {
      labels: props.labels,
      datasets: [
        {
          label: 'Faturamento (R$)',
          data: props.values,
          backgroundColor: 'rgba(99, 102, 241, 0.55)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 520 },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label(ctx) {
              const v = ctx.raw;
              return ` ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)}`;
            },
          },
        },
      },
      scales: {
        x: {
          ticks: { color: tick, maxRotation: 0 },
          grid: { display: false },
        },
        y: {
          beginAtZero: true,
          ticks: {
            color: tick,
            callback(value) {
              return new Intl.NumberFormat('pt-BR', {
                notation: 'compact',
                compactDisplay: 'short',
              }).format(value);
            },
          },
          grid: { color: grid },
        },
      },
    },
  });
}

watch(
  () => [props.labels, props.values, ui.theme],
  () => buildChart(),
  { deep: true },
);

onMounted(() => buildChart());
onBeforeUnmount(() => {
  chart.value?.destroy();
  chart.value = null;
});
</script>

<template>
  <div class="chart-wrap">
    <canvas ref="canvasRef" role="img" aria-label="Gráfico de faturamento por dia" />
  </div>
</template>

<style lang="scss" scoped>
.chart-wrap {
  position: relative;
  height: 280px;
  width: 100%;
}
</style>
