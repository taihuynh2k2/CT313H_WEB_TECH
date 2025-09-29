<template>
  <div>
    <h1>Chào mừng đến với ứng dụng</h1>
    <UserLogin />
  </div>
</template>

<script>
import UserLogin from '../components/UserLogin.vue';

export default {
  name: 'AuthView',
  components: { UserLogin },
};
</script>