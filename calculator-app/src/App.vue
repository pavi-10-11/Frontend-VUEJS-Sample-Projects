<template>
  <div id="app">
    <div class="calculator-container">
      <h1 class="title">Vue Calculator</h1>
      <Calculator />
    </div>
  </div>
</template>

<script>
import Calculator from './components/Calculator.vue'

export default {
  components: {
    Calculator
  }
}
</script>
