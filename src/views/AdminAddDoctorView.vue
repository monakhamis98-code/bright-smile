<template>
  <div class="Admin-add-doctor-view">
    <navbar-component />

    <div class="container">
      <div class="sidebar">
        <h2 style="font-size: 30px; font-weight: bold; text-align: center">
          Admin
        </h2>
        <ul style="list-style: none; padding: 0">
          <li style="margin-bottom: 10px; padding-top: 100px">
            <router-link
              to="/admin-dash"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-hospital" style="margin-right: 10px"></i
              >Dashboard
            </router-link>
          </li>
          <li style="margin-bottom: 10px; padding-top: 0px">
            <router-link
              to="/admin-home"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-home" style="margin-right: 10px"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/admin-add-doctor"
              class="menu-item"
              style="font-size: 23px; text-decoration: none; color: black"
            >
              <i class="fas fa-user-plus" style="margin-right: 10px"></i>Add
              Doctor
            </router-link>
          </li>
        </ul>
      </div>

      <div class="add-doctor-form">
        <h2 style="text-align: center; padding: 0px">Add Doctor</h2>
        <form @submit.prevent="addDoctor" class="doctor-form">
          <div class="form-group">
            <label for="first_name">First Name:</label>
            <input
              type="text"
              id="first_name"
              v-model="doctor.first_name"
              placeholder="FirstName.."
              required
            />

            <label for="last_name">Last Name:</label>
            <input
              type="text"
              id="last_name"
              v-model="doctor.last_name"
              placeholder="LastName.."
              required
            />
          </div>
          <div class="form-group">
            <label for="email">Email:</label>
            <input
              type="text"
              id="email"
              v-model="doctor.email"
              placeholder="Email.."
              required
            />

            <label for="password">Password</label>
            <input
              type="text"
              id="password"
              v-model="doctor.password"
              placeholder="password.."
              required
            />
          </div>

          <div class="form-group">
            <label for="date_of_birth">Date Of Birth:</label>
            <vue-flatpickr
              id="datepicker"
              class="form-control"
              placeholder="Date of Birth"
              v-model="doctor.date_of_birth"
              :config="datePickerConfig"
            ></vue-flatpickr>

            <label for="address">Address:</label>
            <input
              type="text"
              id="address"
              v-model="doctor.address"
              placeholder="address.."
              required
            />
          </div>

          <div class="form-group">
            <label for="phone">Phone Number:</label>
            <input
              type="tel"
              id="phone"
              v-model="doctor.phone"
              placeholder="phone.."
              required
            />

            <label for="gender">Gender:</label>
            <select id="gender" v-model="doctor.gender" required>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div class="form-group">
            <label for="workDays">Work Days:</label>
            <select id="workDays" v-model="doctor.working_days" required>
              <option value="STT">STT</option>
              <option value="MWS">MWS</option>
            </select>

            <label for="shift">Shift:</label>
            <select id="shift" v-model="doctor.shift" required>
              <option value="day">day</option>
              <option value="night">night</option>
            </select>
          </div>

          <div class="form-group">
            <label for="specialization">Specialization:</label>
            <input
              type="text"
              id="specialization"
              v-model="doctor.specialization"
              placeholder="specialization.."
              required
            />
            <label for="department">Department:</label>
            <select id="department" v-model="doctor.department_id" required>
              <option
                v-for="department in departments"
                :key="department.id"
                :value="department.id"
              >
                {{ department.name }}
              </option>
            </select>
          </div>

          <div class="form-group" style="justify-content: center">
            <label for="image" class="image-label">
              <div class="image-upload-preview" v-if="selectedImage">
                <img
                  :src="selectedImage"
                  alt="Doctor's image"
                  class="uploaded-image"
                />
              </div>
              <span v-else>
                <i class="fas fa-upload" style="font-size: 3em"></i>
                <br /><br />Click to Add Image
              </span>
            </label>
            <input
              id="image"
              type="file"
              ref="imageInput"
              accept="image/*"
              style="display: none"
              @change="handleImageChange"
            />
          </div>
          <div class="button-group">
            <button type="submit" class="create-button">Create</button>
            <button
              type="button"
              class="cancel-button"
              @click="navigateToDoctors"
            >
              Cancel
            </button>
          </div>
        </form>
        <div v-if="operationSuccess" class="success-message">
          Operation Success
        </div>
        <button
          v-if="operationSuccess"
          @click="navigateToDoctors"
          class="btn btn-primary"
        >
          Back to Receptions page
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import VueFlatpickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
import NavbarComponent from '@/components/NavbarComponent.vue';
import axios from 'axios';
export default {
  components: { NavbarComponent, VueFlatpickr },
  name: 'AdminAddDoctorView',
  data() {
    return {
      doctor: {
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        date_of_birth: '',
        address: '',
        phone: '',
        gender: '',
        working_days: '',
        shift: '',
        specialization: '',
        department_id: '',
      },
      selectedImage: null,
      showError: false,
      datePickerConfig: {
        dateFormat: 'Y-m-d',
      },
      operationSuccess: false,
      departments: [],
    };
  },
  mounted() {
    console.log(this.$refs.imageInput.files[0]);
    axios
      .get('http://127.0.0.1:8000/api/departments')
      .then((response) => {
        this.departments = response.data.data;
      })
      .catch(() => {
        alert('Something wrong happend');
      });
  },
  methods: {
    handleImageChange(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedImage = URL.createObjectURL(file);
      } else {
        this.selectedImage = null;
      }
    },
    validateDateAndImage() {
      this.showError = !this.doctor.date_of_birth || !this.selectedImage;
    },
    addDoctor() {
      this.validateDateAndImage();
      if (!this.showError) {
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('image', this.$refs.imageInput.files[0]);
        formData.append('data', JSON.stringify(this.doctor));

        axios
          .post('http://127.0.0.1:8000/api/doctors', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${token}`,
            },
          })
          .then(() => {
            this.operationSuccess = true;
          })
          .catch(() => {
            alert('Something wrong happend');
          })
          .finally(() => {
            this.doctor = {
              first_name: '',
              last_name: '',
              email: '',
              password: '',
              date_of_birth: '',
              address: '',
              phone: '',
              gender: '',
              working_days: '',
              shift: '',
              specialization: '',
              department_id: '',
            };
            this.selectedImage = null;
          });
      }
    },
    navigateToDoctors() {
      this.$router.push('/admin-doctor');
    },
  },
};
</script>

<style scoped>
.Admin-add-doctor-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 100vh;
  margin-top: -1.7%;
}

.container {
  flex-grow: 1;
  display: flex;
}

.sidebar {
  background-color: white; 
  color: black;
  padding: 20px;
  min-width: 200px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

h2 {
  margin-top: 0;
  font-family: 'Lobster', cursive;
  font-size: 60px;
  padding: 20px;
}

.menu-item {
  color: black;
  text-decoration: none;
}

.menu-item:hover {
  text-decoration: underline;
  background-color: rgb(160, 255, 255);
  background-size: 30px;
}

.add-doctor-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: rgb(241, 227, 208);
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.doctor-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 6px;
}

.doctor-form label {
  width: 45%;
  text-align: left;
  margin-right: 10px;
  font-weight: bold;
  color: #595656;
  font-size: 20px;
  padding: 10px;
}

.doctor-form .image-label {
  width: 50%;
  text-align: center;
  cursor: pointer;
  position: relative;
  background-color: #fff;
  color: #ccc;
  padding: 20px;
  border: 3px solid #0b8598;
  border-radius: 5px;
}

.doctor-form .image-label img {
  max-width: 500%;
  max-height: 150px;
  object-fit: cover;
  border: 1px solid #ccc;
  border-radius: 3px;
  cursor: pointer;
}

.doctor-form input[type='text'],
.doctor-form input[type='date'],
.doctor-form input[type='tel'],
.doctor-form select,
.doctor-form input[type='file'] {
  width: 50%;
  padding: 8px;
  font-size: 19px;
  border: 3px solid #0b8598;
  border-radius: 4px;
}

.button-group {
  display: flex;
  justify-content: space-between; 
  width: 50%;
  margin: 0 auto; 
}

.create-button,
.cancel-button {
  width: 230px; 
  height: 50px; 
  font-size: 16px; 
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 18px;
  border-radius: 3px;
  cursor: pointer;
}

.create-button {
  background-color: blue; 
  color: white; 
}

.cancel-button {
  background-color: gray; 
  color: black; 
}

.create-button:hover,
.cancel-button:hover {
  border: 5px solid rgb(221, 221, 232);
}
</style>
