<template>
  <div class="panel">
    <h2>Counter</h2>
    <h3>{{ count }}</h3>

    <div class="row">
      <label>Step:</label>
      <input type="number" v-model.number="step" min="1" />
    </div>

    <div class="btn-group">
      <button class="btn inc" @click="count += step">➕ Increment</button>
      <button class="btn dec" @click="count -= step">➖ Decrement</button>
      <button class="btn reset" @click="reset">🔄 Reset</button>
    </div>

    <p :class="{ positive: count > 0, negative: count < 0 }">
      Status: {{ count === 0 ? 'Neutral' : count > 0 ? 'Positive' : 'Negative' }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'CounterPanel',
  data() {
    return {
      count: 0,
      step: 1
    }
  },
  methods: {
    reset() {
      this.count = 0
      this.step = 1
    }
  }
}
</script>

<style scoped>
.panel { padding: 16px; border: 1px solid #ddd; border-radius: 12px; width: 320px; }
.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }
.btn-group { display: flex; gap: 8px; margin-top: 10px; }
.btn { padding: 8px 12px; border: none; border-radius: 8px; color: #fff; cursor: pointer; }
.inc { background: #28a745; } .dec { background: #dc3545; } .reset { background: #007bff; }
.positive { color: #2e7d32; font-weight: 700; } .negative { color: #c62828; font-weight: 700; }
</style>
