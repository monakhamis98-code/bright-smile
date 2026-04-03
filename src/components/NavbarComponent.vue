<template>
  <nav class="navbar navbar-light bg-light" style="height: 11%">
    <div class="container-fluid">
      <router-link to="/" class="navbar-brand me-2">
        <h6>
          <i class="fas fa-tooth"></i>
          BrightSmile
        </h6>
      </router-link>
     

      <button
        class="btn btn-outline-danger ml-auto"
        @click="logout"
        :disabled="isLoading"
      >
        <span v-if="!isLoading">Logout</span>
        <div v-else class="loading-spinner"></div>
      </button>
    </div>
  </nav>
</template>

<script>
import axios from 'axios';
export default {
  data() {
    return { isLoading: false };
  },
  methods: {
    logout() {
      this.isLoading = true;
      const token = localStorage.getItem('token');
      axios
        .get('http://127.0.0.1:8000/api/auth/logout', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          if (response.status === 204) {
            localStorage.clear();
            this.$router.push('/login');
          }
        })
        .catch(() => {
          this.$router.push('/login');
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
  },
};
</script>

<style scoped>
.loading-spinner {
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid red;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: spin 2s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
