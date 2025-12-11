<template>
  <div class="app-container">
    <LoginForm />
    <hr />
    <RegisterForm />
  </div>
</template>

<script>
import LoginForm from './components/LoginForm.vue';
import RegisterForm from './components/RegisterForm.vue';

export default {
  components: {
    LoginForm,
    RegisterForm,
  },
};
</script>

<style>
.app-container {
  text-align: center;
  margin-top: 50px;
}
</style>
