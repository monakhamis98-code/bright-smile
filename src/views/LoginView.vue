<template>
  <div class="login-view" style="margin-top: -1.7%">
    <div id="login-page">
      <div class="login-container">
        <div class="login-header">
          <a class="navbar-brand" href="#">
            <h6>
              <i class="fas fa-tooth"></i>
              BrightSmile
            </h6>
          </a>
          <h1
            style="
              color: #fff;
              font-family: 'Lobster', cursive;
              font-size: 36px;
            "
          >
            Welcome
          </h1>
        </div>
        <br />
        <div class="login-form">
          <form @submit.prevent="login">
            <div class="form-group">
              <select
                v-model="formData.user_type"
                name="userType"
                class="form-control"
                required
              >
                <option value="">Select User Type</option>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="admin">Admin</option>
                <option value="reception">Reception</option>
              </select>
            </div>
            <div class="form-group">
              <input
                v-model="formData.email"
                name="email"
                class="form-control"
                placeholder="Email"
                type="email"
                required
              />
            </div>
            <div class="form-group">
              <input
                v-model="formData.password"
                name="password"
                type="password"
                class="form-control"
                placeholder="Password"
                minlength="8"
                required
              />
            </div>
            <br />
            <div class="form-group">
              <button
                type="submit"
                class="btn btn-primary btn-block"
                :disabled="isLoading"
              >
                <span v-if="!isLoading">Login</span>
                <div v-else class="loading-spinner"></div>
              </button>
            </div>
          </form>
        </div>
        <br />
        <div class="register-link" style="font-size: 15px">
          <p>
            Don't have an account?
            <router-link to="/register">Register</router-link>
          </p>
        </div>
      </div>
    </div>
    <HeaderComponent />
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import { reactive } from 'vue';
import axios from 'axios';

export default {
  name: 'login-view',
  components: {
    HeaderComponent,
  },
  data() {
    const formData = reactive({
      user_type: '',
      email: '',
      password: '',
    });

    return {
      formData,
      isLoading: false,
    };
  },
  methods: {
    async login() {
      this.isLoading = true;
      await axios
        .post('http://127.0.0.1:8000/api/auth/login', this.formData, {
          headers: { 'Content-Type': 'application/json' },
        })
        .then((response) => {
          const token = response.data.token;
          localStorage.setItem('token', token);
          const user = response.data.data;
          localStorage.setItem('user', JSON.stringify(user));

          switch (this.formData.user_type) {
            case 'patient':
              this.$router.push('/patient-home');
              break;
            case 'doctor':
              this.$router.push('/doctor-home');
              break;
            case 'reception':
              this.$router.push('/reception-home');
              break;
            case 'admin':
              this.$router.push('/admin-dash');
              break;
            default:
              break;
          }
        })
        .catch((e) => {
          if (e.response.status === 401) {
            alert(e.response.data.message);
          } else {
            alert('Something wrong happend');
          }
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
  border-top: 4px solid #fff;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  animation: spin 2s linear infinite;
  position: relative;
  left: 45%;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

#login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 90vh;
  /* background-image: url("../assets/vvvvvvvvvvvvv.jpg"); تحديد صورة الخلفية */
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}

.login-container {
  background-color: #b7d8ee;
  border-radius: 10px;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
  width: 400px;
  height: 500px;
  padding: 30px;
  text-align: center;
}

.login-header img {
  max-width: 100px;
}

.login-header h1 {
  font-size: 24px;
  margin-top: 10px;
}

.login-form .form-group {
  margin-bottom: 15px;
}

.login-form input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
}

.login-form button {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: #fff;
  font-size: 18px;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
}

.login-form button:hover {
  background-color: #0056b3;
}
</style>
