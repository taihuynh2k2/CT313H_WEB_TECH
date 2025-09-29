import { defineStore } from 'pinia';
import { api } from '../services/api';

export const useTaskStore = defineStore('taskStore', {
  state: () => ({
    tasks: [],
  }),
  actions: {
    async fetchTasks() {
      try {
        this.tasks = await api.getTasks();
      } catch (error) {
        console.error('Lỗi khi lấy danh sách công việc:', error);
      }
    },
    async addTask(title) {
      try {
        const newTask = await api.addTask({ title });
        this.tasks.push(newTask);
      } catch (error) {
        console.error('Lỗi khi thêm công việc:', error);
      }
    },
    async deleteTask(id) {
      try {
        await api.deleteTask(id);
        this.tasks = this.tasks.filter((task) => task.id !== id);
      } catch (error) {
        console.error('Lỗi khi xóa công việc:', error);
      }
    },
  },
});