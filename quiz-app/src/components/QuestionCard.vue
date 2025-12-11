<template>
  <div class="card">
    <h2>{{ question.text }}</h2>
    <div class="options">
      <button 
        v-for="(opt, i) in question.options" 
        :key="i"
        :class="['option', { selected: chosen === i }]"
        @click="$emit('select', i)"
      >
        {{ opt }}
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  question: Object,
  chosen: Number
})
</script>

<style scoped>
.card { padding: 16px; border: 1px solid #ddd; border-radius: 10px; }
.options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-top: 12px;
}
.option {
  padding: 10px;
  border: none;
  border-radius: 8px;
  background: #eee;
  cursor: pointer;
}
.option:hover { background: #ddd; }
.selected { background: #42b883; color: white; }
</style>
