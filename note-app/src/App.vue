<template>
  <div id="app">
    <h1>Note App </h1>
    <NoteApp />
  </div>
</template>

<script>
import NoteApp from './components/NoteApp.vue';

export default {
  components: {
    NoteApp
  }
}
</script>

<style>
body {
  font-family: Arial, sans-serif;
  margin: 2rem;
}

h1 {
  text-align: center;
}
</style>
