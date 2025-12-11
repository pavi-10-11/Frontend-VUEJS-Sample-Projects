<template>
  <div class="min-h-screen bg-surface">
    <header class="container">
      <h1>⏱️ Vue Stopwatch & Timer</h1>
      <p class="subtitle">Lifecycle hooks + CSS transitions</p>

      <div class="tabs">
        <button
          :class="['tab', currentTab === 'stopwatch' && 'active']"
          @click="currentTab = 'stopwatch'"
        >
          Stopwatch
        </button>
        <button
          :class="['tab', currentTab === 'timer' && 'active']"
          @click="currentTab = 'timer'"
        >
          Countdown
        </button>
      </div>
    </header>

    <main class="container">
      <Transition name="slide-fade" mode="out-in">
        <component
          :is="currentTab === 'stopwatch' ? Stopwatch : CountdownTimer"
          :key="currentTab"
        />
      </Transition>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Stopwatch from './components/Stopwatch.vue'
import CountdownTimer from './components/CountdownTimer.vue'

const currentTab = ref('stopwatch')
</script>

<style>
/* minimal styles so project runs */
body {
  margin: 0;
  font-family: sans-serif;
  background: #101225;
  color: #fff;
}
.container {
  padding: 20px;
}
.tabs {
  display: flex;
  gap: 10px;
}
.tab {
  padding: 8px 12px;
  cursor: pointer;
  border: none;
  border-radius: 6px;
  background: #333;
  color: #fff;
}
.tab.active {
  background: #5e81ff;
}
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s ease;
}
.slide-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
.card {
  background: #0626f7ff;
  border-radius: 10px;
  padding: 20px;
  margin-top: 20px;
}
.time {
  font-size: 40px;
  font-weight: bold;
  text-align: center;
}
.actions {
  margin-top: 15px;
  display: flex;
  gap: 10px;
}
button {
  padding: 8px 12px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
</style>
