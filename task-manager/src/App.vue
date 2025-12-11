<template>
  <div class="app">
    <h1>Dashboard</h1>

    <div class="grid">
      <!-- Counter panel -->
      <CounterPanel />

      <!-- Task Manager panel -->
      <div class="panel">
        <h2>Task Manager</h2>
        <AddTask @add-task="addTask" />

        <div class="filters">
          <button
            v-for="f in filters"
            :key="f"
            :class="['chip', { active: filter === f }]"
            @click="filter = f"
          >
            {{ f }}
          </button>
        </div>

        <TaskList
          :tasks="filteredTasks"
          @toggle-task="toggleTask"
          @delete-task="deleteTask"
        />
      </div>
    </div>
  </div>
</template>

<script>
import CounterPanel from './components/CounterPanel.vue'
import AddTask from './components/AddTask.vue'
import TaskList from './components/TaskList.vue'

export default {
  name: 'App',
  components: { CounterPanel, AddTask, TaskList },
  data() {
    return {
      tasks: [],
      filter: 'All',
      filters: ['All', 'Active', 'Completed']
    }
  },
  computed: {
    filteredTasks() {
      if (this.filter === 'Active') return this.tasks.filter(t => !t.done)
      if (this.filter === 'Completed') return this.tasks.filter(t => t.done)
      return this.tasks
    }
  },
  created() {
    const saved = localStorage.getItem('tasks')
    this.tasks = saved ? JSON.parse(saved) : [
      { id: 1, text: 'Learn Vue basics', done: false },
      { id: 2, text: 'Build Counter + Tasks', done: true }
    ]
  },
  methods: {
    persist() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
    },
    addTask(text) {
      this.tasks.push({ id: Date.now(), text, done: false })
      this.persist()
    },
    toggleTask(id) {
      const t = this.tasks.find(t => t.id === id)
      if (t) t.done = !t.done
      this.persist()
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id)
      this.persist()
    }
  }
}
</script>

<style>
* { box-sizing: border-box; }
body, #app { margin: 0; font-family: Inter, Arial, sans-serif; }
.app { padding: 24px; }
h1 { margin-bottom: 16px; }

.grid {
  display: flex;            
  gap: 16px;
  flex-wrap: wrap;
  align-items: flex-start;
}
.panel {
  padding: 16px;
  border: 1px solid #ddd;
  border-radius: 12px;
  width: 360px;
}

.filters { display: flex; gap: 8px; margin: 12px 0; }
.chip {
  padding: 6px 10px;
  border: 1px solid #ccccccee;
  border-radius: 999px;
  background: #f7f7f7;
  cursor: pointer;
}
.chip.active { border-color: #ec9c09ff; background: #e3f2fd; }
</style>
