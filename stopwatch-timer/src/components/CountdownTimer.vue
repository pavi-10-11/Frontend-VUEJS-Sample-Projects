<template>
  <section class="card">
    <h2>Countdown Timer</h2>

    <div>
      <label>Minutes</label>
      <input type="number" min="0" v-model.number="mins" />
    </div>
    <div>
      <label>Seconds</label>
      <input type="number" min="0" max="59" v-model.number="secs" />
    </div>

    <div class="time">{{ t_mm }}:{{ t_ss }}.{{ t_cs }}</div>

    <div class="actions">
      <button @click="start" :disabled="running || totalMs === 0">Start</button>
      <button @click="pause" :disabled="!running">Pause</button>
      <button @click="reset">Reset</button>
    </div>

    <p v-if="done">⏰ Time's up!</p>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue'

const mins = ref(0)
const secs = ref(30)
const running = ref(false)
const done = ref(false)
const remainingMs = ref(0)
let endTs = 0
let rafId = null

const totalMs = computed(() =>
  Math.max(0, (mins.value * 60 + secs.value) * 1000)
)

function start() {
  if (running.value) return
  if (remainingMs.value === 0) remainingMs.value = totalMs.value
  if (remainingMs.value <= 0) return
  done.value = false
  running.value = true
  endTs = performance.now() + remainingMs.value
  rafId = requestAnimationFrame(tick)
}

function tick(now) {
  if (!running.value) return
  if (!now) now = performance.now()
  remainingMs.value = Math.max(0, Math.round(endTs - now))
  if (remainingMs.value === 0) {
    running.value = false
    done.value = true
    if (rafId) cancelAnimationFrame(rafId)
    return
  }
  rafId = requestAnimationFrame(tick)
}

function pause() {
  running.value = false
  if (rafId) cancelAnimationFrame(rafId)
}
function reset() {
  pause()
  remainingMs.value = 0
  done.value = false
}

const t_mm = computed(() =>
  String(Math.floor(remainingMs.value / 60000)).padStart(2, '0')
)
const t_ss = computed(() =>
  String(Math.floor((remainingMs.value % 60000) / 1000)).padStart(2, '0')
)
const t_cs = computed(() =>
  String(Math.floor((remainingMs.value % 1000) / 10)).padStart(2, '0')
)

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>
