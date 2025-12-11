<template>
  <div :style="{ backgroundColor: pageBgColor, minHeight: '100vh', padding: '20px' }">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/recipes">Recipes</router-link> |
      <router-link to="/about">About</router-link>
    </nav>

    <router-view :key="$route.fullPath"></router-view>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const pageBgColor = computed(() => {
  switch (route.path) {
    case '/':
      return '#f0f8ff';  
    case '/recipes':
      return '#c2b8f1ff';  
    case '/about':
      return '#90f390ff';  
    default:
      return '#fc0707ff';  
  }
});
</script>

<style>
nav {
  margin-bottom: 20px;
}

nav a {
  margin-right: 15px;
  text-decoration: none;
  font-weight: bold;
  color: #333;
}

nav a.router-link-active {
  color: #007BFF;
}
</style>
