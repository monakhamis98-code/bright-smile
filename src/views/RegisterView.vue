<template>
  <div class="register-view" style="margin-top: -1.7%">
    <div id="register-page">
      <div class="login-box">
        <div class="login-link">
          <h1>Welcome Back!</h1>
          <br />
          <p>You can login from here if you already have an account</p>
          <br />
          <router-link to="/login" class="btn btn-primary">Login</router-link>
        </div>
      </div>
      <div class="register-container">
        <div class="register-header">
          <h1
            style="
              color: #fff;
              font-family: 'Lobster', cursive;
              font-size: 36px;
            "
          >
            Create Account
          </h1>
        </div>
        <br />
        <div class="form-row">
          <form @submit.prevent="register">
            <div class="form-group">
              <input
                v-model="formData.first_name"
                name="firstname"
                class="form-control"
                placeholder="First Name"
                required
              />

              <input
                v-model="formData.last_name"
                name="lastname"
                class="form-control"
                placeholder="Last Name"
                required
              />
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

              <input
                v-model="formData.password"
                name="password"
                type="password"
                class="form-control"
                id="inputPassword4"
                placeholder="Password"
                minlength="8"
                required
              />
            </div>

            <div class="form-group">
              <vue-flatpickr
                class="form-control"
                placeholder="Date of Birth"
                v-model="formData.date_of_birth"
                :config="datePickerConfig"
              ></vue-flatpickr>
              <span class="error" v-if="showError">Please select a date.</span>
            </div>

            <div class="form-group">
              <input
                class="form-control"
                name="address"
                v-model="formData.address"
                placeholder="address"
                required
              />
            </div>

            <div class="form-group">
              <input
                class="form-control"
                name="phone"
                v-model="formData.phone"
                placeholder="Phone"
                required
              />
            </div>

            <div class="form-group">
              <label for="inputgender">Gender:</label>
              <input
                type="radio"
                id="male"
                name="gender"
                value="Male"
                required
                v-model="formData.gender"
              />
              <label for="male">Male</label>
              <input
                type="radio"
                id="female"
                name="gender"
                value="Female"
                required
                v-model="formData.gender"
              />
              <label for="female">Female</label>
            </div>

            <div class="form-group">
              <label for="inputmaritalStatus">Marital Status:</label>
              <input
                type="radio"
                id="single"
                name="maritalStatus"
                value="Single"
                required
                v-model="formData.martial_status"
              />
              <label for="single">Single</label>
              <input
                type="radio"
                id="married"
                name="maritalStatus"
                value="Married"
                required
                v-model="formData.martial_status"
              />
              <label for="married">Married</label>
            </div>

            <div class="form-group">
              <label for="healthConditions">Health Status:</label>
              <input
                type="radio"
                id="heart"
                name="healthStatus"
                value="heart"
                v-model="formData.health_status"
              />
              <label for="heart">Heart</label>
              <input
                type="radio"
                id="diabetes"
                name="healthStatus"
                value="diabetes"
                v-model="formData.health_status"
              />
              <label for="diabetes">Diabetes</label>
              <input
                type="radio"
                id="hepatositis"
                name="healthStatus"
                value="hepatositis"
                v-model="formData.health_status"
              />
              <label for="hepatositis">Hepatositis</label>
              <input
                type="radio"
                id="mouthCancer"
                name="healthStatus"
                value="mouthCancer"
                v-model="formData.health_status"
              />
              <label for="mouthCancer">Mouth Cancer</label>
              <input
                type="radio"
                id="none"
                name="healthStatus"
                value="null"
                placeholder="Null"
                v-model="formData.health_status"
              />
              <label for="null">Null</label>
            </div>

            <div class="form-group">
              <button type="submit" class="btn btn-primary btn-block">
                Sign Up
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
    <HeaderComponent />
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import VueFlatpickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import { reactive } from 'vue';
import axios from 'axios';

export default {
  name: 'register-view',
  components: {
    HeaderComponent,
    VueFlatpickr,
  },

  data() {
    const formData = reactive({
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      date_of_birth: '',
      address: '',
      phone: '',
      gender: '',
      martial_status: '',
      health_status: '',
    });

    return {
      formData,
      showError: false,
      datePickerConfig: {
        dateFormat: 'Y-m-d',
      },
    };
  },
  methods: {
    validateDate() {
      this.showError = !this.formData.date_of_birth;
    },
    async register() {
      this.validateDate();
      if (!this.showError) {
        axios
          .post('http://127.0.0.1:8000/api/auth/register', this.formData, {
            headers: { 'Content-Type': 'application/json' },
          })
          .then((response) => {
            const token = response.data.token;
            localStorage.setItem('token', token);
            const user = response.data.data;
            localStorage.setItem('user', JSON.stringify(user));
            this.$router.push('/patient-home');
          })
          .catch((error) => {
            console.log(error);
          });
      }
    },
  },
};
</script>

<style scoped>
.error {
  color: red;
  font-weight: bold;
}
#register-page {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 120vh;
  background-image: url('../assets/register.webp');
  background-size: 1200px 550px;
  background-repeat: no-repeat;
  background-position: top center;
}

.register-container {
  background-color: #b7d8ee;
  border-radius: 10px;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
  padding: 50px;
  width: 900px;
  text-align: center;
  margin-right: 25%;
  margin-top: 8%;
  box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.5);
}

.register-header {
  background-color: #007bff;
  color: #fff;
  font-family: 'Lobster', cursive;
  font-size: 36px;
  padding: 10px;
  border-radius: 10px 10px 0 0;
}

.form-row button {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: #fff;
  font-size: 18px;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
}
.form-row button:hover {
  background-color: #0056b3;
}

.form-group {
  margin-bottom: 15px;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
}

label {
  font-weight: bold;
}

.form-group {
  display: flex;
  align-items: center; 
  gap: 10px; 
}


.form-group label {
  flex: 1; 
}


.form-group input {
  flex: 2; 
}

.login-box {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  border: 1px solid #ccc;
  width: 500px;
  margin: 0 auto;
  margin-left: 22%;
  background-color: #b7d8ee;
  border-radius: 10px;
  box-shadow: 20px 20px 20px rgba(9, 9, 9, 0.2);
  padding: 45px;
  text-align: center;
  height: 85%;
  border-right: 2px solid #0667ee;
  margin-top: 8%;
  box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.5);
}

.login-link {
  font-size: 15px;
}

.login-link p {
  margin: 0;
  color: white;
  font-size: 20px;
}
.login-link h1 {
  margin: 0;
  color: white;
  font-family: 'Lobster', cursive;
  font-size: 36px;
}

.login-link .btn {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: #fff;
  font-size: 18px;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
}

.login-link .btn:hover {
  background-color: #0056b3;
}
</style>
