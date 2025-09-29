<template>
  <div class="task-list">
    <h2>Danh sách công việc</h2>
    <input
      v-model="newTask"
      @keyup.enter="addTask"
      placeholder="Nhập công việc mới"
    />
    <div v-for="task in tasks" :key="task.id">
      <TaskItem :task="task" @delete="deleteTask" />
    </div>
  </div>
</template>

<script>
import { useTaskStore } from '../stores/taskStore';
import TaskItem from './TaskItem.vue';

export default {
  name: 'TaskList',
  components: { TaskItem },
  data() {
    return {
      newTask: '',
    };
  },
  computed: {
    tasks() {
      return useTaskStore().tasks;
    },
  },
  methods: {
    async addTask() {
      if (this.newTask.trim()) {
        await useTaskStore().addTask(this.newTask);
        this.newTask = '';
      }
    },
    async deleteTask(id) {
      await useTaskStore().deleteTask(id);
    },
  },
};
</script>