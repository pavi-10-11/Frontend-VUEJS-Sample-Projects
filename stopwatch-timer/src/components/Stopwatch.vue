<template>
  <section class="card">
    <h2>Stopwatch</h2>
    <div class="time">{{ mm }}:{{ ss }}.{{ cs }}</div>

    <div class="actions">
      <button @click="toggle">{{ running ? 'Pause' : 'Start' }}</button>
      <button @click="lap" :disabled="!canLap">Lap</button>
      <button @click="reset" :disabled="!canReset">Reset</button>
    </div>

    <h3>Laps</h3>
    <ul>
      <li v-for="(lapItem, i) in laps" :key="lapItem.id">
        #{{ i + 1 }} – {{ formatMs(lapItem.splitMs) }}
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const running = ref(false)
const elapsedMs = ref(0)
const laps = ref([])
let rafId = null
let startTs = 0

function tick(now) {
  if (!running.value) return
  if (!now) now = performance.now()
  elapsedMs.value = now - startTs
  rafId = requestAnimationFrame(tick)
}

function start() {
  if (running.value) return
  running.value = true
  startTs = performance.now() - elapsedMs.value
  rafId = requestAnimationFrame(tick)
}
function pause() {
  running.value = false
  if (rafId) cancelAnimationFrame(rafId)
}
function toggle() {
  running.value ? pause() : start()
}
function reset() {
  pause()
  elapsedMs.value = 0
  laps.value = []
}
function lap() {
  if (!canLap.value) return
  const prev = laps.value.at(-1)
  const splitMs = Math.round(elapsedMs.value)
  const deltaMs = prev ? splitMs - prev.splitMs : splitMs
  laps.value.unshift({ id: Date.now(), splitMs, deltaMs })
}

const canReset = computed(() => elapsedMs.value > 0)
const canLap = computed(() => elapsedMs.value > 0)

const mm = computed(() =>
  String(Math.floor(elapsedMs.value / 60000)).padStart(2, '0')
)
const ss = computed(() =>
  String(Math.floor((elapsedMs.value % 60000) / 1000)).padStart(2, '0')
)
const cs = computed(() =>
  String(Math.floor((elapsedMs.value % 1000) / 10)).padStart(2, '0')
)

function formatMs(ms) {
  const m = Math.floor(ms / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  const c = Math.floor((ms % 1000) / 10)
  return `${String(m).padStart(2, '0')}:${String(s).padStart(
    2,
    '0'
  )}.${String(c).padStart(2, '0')}`
}

onMounted(() => {
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') toggle()
  })
})
onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
})
</script>
