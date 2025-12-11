<template>
  <div class="list">
    <TaskItem
      v-for="t in tasks"
      :key="t.id"
      :task="t"
      @toggle="$emit('toggle-task', $event)"
      @delete="$emit('delete-task', $event)"
    />
    <p v-if="!tasks.length" class="empty">No tasks yet. Add one! ✨</p>
  </div>
</template>

<script>
import TaskItem from './TaskItem.vue'
export default {
  name: 'TaskList',
  components: { TaskItem },
  props: { tasks: { type: Array, required: true } }
}
</script>

<style scoped>
.list { display: flex; flex-direction: column; gap: 10px; }
.empty { text-align: center; color: #777; padding: 8px; }
</style>
