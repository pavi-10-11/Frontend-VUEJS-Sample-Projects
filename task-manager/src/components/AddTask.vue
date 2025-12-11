<template>
  <div class="add-task">
    <input
      v-model.trim="text"
      @keyup.enter="submit"
      placeholder="Add a new task..."
    />
    <button @click="submit">Add</button>
  </div>
</template>

<script>
export default {
  name: 'AddTask',
  data() {
    return { text: '' }
  },
  methods: {
    submit() {
      if (!this.text) return
      this.$emit('add-task', this.text)
      this.text = ''
    }
  }
}
</script>

<style scoped>
.add-task { display: flex; gap: 8px; }
input { flex: 1; padding: 8px; border: 1px solid #ccc; border-radius: 8px; }
button { padding: 8px 12px; border: none; border-radius: 8px; background: #1e88e5; color: #fff; cursor: pointer; }
</style>
