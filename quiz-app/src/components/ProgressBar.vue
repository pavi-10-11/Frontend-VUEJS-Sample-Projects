<template>
  <div class="progress">
    <div class="bar" :style="{ width: (value * 100) + '%' }"></div>
  </div>
</template>

<script setup>
defineProps({
  value: { type: Number, required: true }
})
</script>

<style scoped>
.progress {
  width: 100%;
  height: 12px;
  background: #eee;
  border-radius: 6px;
}
.bar {
  height: 100%;
  background: #42b883;
  transition: width 0.3s;
}
</style>
