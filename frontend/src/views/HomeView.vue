<template>
  <div>
    <h1>Ứng dụng quản lý công việc</h1>
    <NotificationPanel />
    <button v-if="isAuthenticated" @click="logout">Đăng xuất</button>
    <TaskList v-if="isAuthenticated" />
  </div>
</template>

<script>
import TaskList from '../components/TaskList.vue';
import NotificationPanel from '../components/NotificationPanel.vue';
import { useUserStore } from '../stores/userStore';
import { useTaskStore } from '../stores/taskStore';

export default {
  name: 'HomeView',
  components: { TaskList, NotificationPanel },
  computed: {
    isAuthenticated() {
      return useUserStore().isAuthenticated;
    },
  },
  methods: {
    logout() {
      useUserStore().logout();
      this.$router.push('/auth');
    },
  },
  async created() {
    if (useUserStore().isAuthenticated) {
      await useTaskStore().fetchTasks();
    }
  },
};
</script>