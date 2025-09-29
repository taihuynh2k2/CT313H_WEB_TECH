import { defineStore } from 'pinia';
import { api } from '../services/api';

export const useUserStore = defineStore('userStore', {
  state: () => ({
    user: null,
    isAuthenticated: false,
    token: null,
  }),
  actions: {
    async login(username, password) {
      try {
        const response = await api.login({ username, password });
        this.user = response.user;
        this.token = response.token;
        this.isAuthenticated = true;
        api.setToken(this.token);
      } catch (error) {
        throw new Error('Thông tin đăng nhập không hợp lệ');
      }
    },
    async register(username, password) {
      try {
        const response = await api.register({ username, password });
        this.user = response.user;
        this.token = response.token;
        this.isAuthenticated = true;
        api.setToken(this.token);
      } catch (error) {
        throw new Error('Thông tin đăng ký không hợp lệ');
      }
    },
    logout() {
      this.user = null;
      this.token = null;
      this.isAuthenticated = false;
      api.setToken(null);
    },
  },
});