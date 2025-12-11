<template>
  <div class="task" :class="{ done: task.done }">
    <label class="left">
      <input type="checkbox" :checked="task.done" @change="$emit('toggle', task.id)" />
      <span>{{ task.text }}</span>
    </label>

    <div class="actions">
      <button title="Delete" @click="$emit('delete', task.id)">❌</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TaskItem',
  props: { task: { type: Object, required: true } }
}
</script>

<style scoped>
.task { display: flex; justify-content: space-between; align-items: center; padding: 10px;
        border: 1px solid #eee; border-radius: 10px; }
.left { display: flex; align-items: center; gap: 10px; }
.done span { text-decoration: line-through; color: #777; }
.actions button { background: transparent; border: none; font-size: 18px; cursor: pointer; }
</style>
