<template>
  <div class="Admin-doctor-view">
    <nav class="navbar navbar-light bg-light" style="height: 11%">
      <div class="container-fluid">
        <router-link to="/" class="navbar-brand me-2">
          <h6>
            <i class="fas fa-tooth"></i>
            BrightSmile
          </h6>
        </router-link>
        <div class="d-flex">
          <input
            class="form-control me-2"
            type="search"
            v-model="searchTerm"
            @input="search"
            @ended="isSearching = false"
            placeholder="Search"
            aria-label="Search"
          />
        </div>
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

      <div class="admin-dashboard">
        <div class="edit-doctor-form" v-if="isEditing">
          <h2 style="text-align: center; padding: 0px">Edit Doctor</h2>
          <form @submit.prevent="editDoctor" class="doctor-form">
            <div class="form-group">
              <label for="phone">Phone Number:</label>
              <input
                type="text"
                id="phone"
                v-model="doctor.phone"
                placeholder="phone..."
                required
              />
              <label for="address">Address:</label>
              <input
                type="text"
                id="address"
                v-model="doctor.address"
                placeholder="address..."
                required
              />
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
              <button type="submit" class="update-button">Update</button>
              <button
                type="button"
                class="cancel-button"
                @click="this.isEditing = false"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
        <div v-if="!isEditing" class="dashboard-tiles">
          <div class="dashboard-tile" style="background-color: #ffa07a">
            <i class="fas fa-users" style="font-size: 300%"></i>
            <h3>Patients</h3>
            <p style="font-size: 200%">{{ patientPercentage }}</p>
          </div>
          <div class="dashboard-tile" style="background-color: #98fb98">
            <i class="far fa-calendar-alt" style="font-size: 300%"></i>
            <h3>Appointments</h3>
            <p style="font-size: 200%">{{ appointmentPercentage }}</p>
          </div>
          <div class="dashboard-tile" style="background-color: #87ceeb">
            <i class="fas fa-user-md" style="font-size: 300%"></i>
            <!-- تم تغيير الأيقونة إلى سن الأسنان -->
            <h3>Doctors</h3>
            <p style="font-size: 200%">{{ doctorPercentage }}</p>
          </div>
          <div class="dashboard-tile" style="background-color: #ffd700">
            <i class="fas fa-user" style="font-size: 300%"></i>
            <!-- تمت إضافة أيقونة لمكتب الاستقبال -->
            <h3>Reception</h3>
            <p style="font-size: 200%">{{ receptionPercentage }}</p>
          </div>
        </div>

        <table
          v-if="!isEditing"
          class="table table-striped"
          style="width: 112%"
        >
          <thead>
            <tr>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Image</th>
              <th>Date Of Birth</th>
              <th>Address</th>
              <th>Phone Number</th>
              <th>Gender</th>
              <th>Work Days</th>
              <th>Work Hours</th>
              <th>Date Of Employment</th>
              <th>Specialization</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody v-if="!isSearching">
            <tr v-for="(doctor, index) in doctors" :key="index">
              <td>{{ doctor.user.first_name }}</td>
              <td>{{ doctor.user.last_name }}</td>
              <td>
                <img
                  :src="doctor.image"
                  alt="Doctor Image"
                  width="50"
                  height="50"
                />
              </td>
              <td>{{ doctor.user.date_of_birth }}</td>
              <td>{{ doctor.user.address }}</td>
              <td>{{ doctor.user.phone }}</td>
              <td>{{ doctor.user.gender }}</td>
              <td>{{ doctor.working_days }}</td>
              <td>{{ doctor.shift }}</td>
              <td>{{ getDateOnly(doctor.user.created_at) }}</td>
              <td>{{ doctor.specialization }}</td>
              <td>
                <button
                  @click="toggleDoctorEdit(doctor.id, index)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  @click="deleteDoctor(index, doctor.id)"
                  class="btn btn-danger"
                >
                  <i class="fas fa-times"></i>
                </button>
              </td>
            </tr>
          </tbody>
          <tbody v-if="isSearching">
            <tr v-for="(user, index) in searchResults" :key="index">
              <td>{{ user.first_name }}</td>
              <td>{{ user.last_name }}</td>
              <td>
                <img
                  :src="user.doctor.image"
                  alt="user Image"
                  width="50"
                  height="50"
                />
              </td>
              <td>{{ user.date_of_birth }}</td>
              <td>{{ user.address }}</td>
              <td>{{ user.phone }}</td>
              <td>{{ user.gender }}</td>
              <td>{{ user.doctor.working_days }}</td>
              <td>{{ user.doctor.shift }}</td>
              <td>{{ getDateOnly(user.created_at) }}</td>
              <td>{{ user.doctor.specialization }}</td>
              <td>
                <button
                  @click="toggleDoctorEdit(user.doctor.id, index)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  @click="deleteDoctor(index, user.doctor.id)"
                  class="btn btn-danger"
                >
                  <i class="fas fa-times"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script>
import axios from 'axios';

export default {
  components: {},
  name: 'AdminDoctorView',
  data() {
    return {
      isEditing: false,
      editedDoctorId: null,
      editedDoctorIndex: null,
      patientPercentage: 175,
      appointmentPercentage: 60,
      doctorPercentage: 15,
      receptionPercentage: 5,
      doctors: [],
      doctor: { address: '', phone: '', working_days: '', shift: '' },
      selectedImage: null,
      searchTerm: '',
      searchResults: [],
      isSearching: false,
      isLoading: false,
      token: '',
    };
  },
  mounted() {
    this.token = localStorage.getItem('token');
    axios
      .get('http://127.0.0.1:8000/api/doctors')
      .then((response) => {
        this.doctors = response.data.data;
      })
      .catch(() => {
        alert('Something wrong happend');
      });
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
    toggleDoctorEdit(id, index) {
      this.editedDoctorIndex = index;
      const selectedDoctor = this.doctors[index];
      this.doctor = {
        address: selectedDoctor.user.address,
        phone: selectedDoctor.user.phone,
        shift: selectedDoctor.shift,
        working_days: selectedDoctor.working_days,
      };
      this.selectedImage = selectedDoctor.image;
      this.editedDoctorId = id;
      this.isEditing = true;
    },
    handleImageChange(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedImage = URL.createObjectURL(file);
      } else {
        this.selectedImage = null;
      }
    },
    getDateOnly(dateTime) {
      return dateTime.substring(0, 10);
    },
    search() {
      axios
        .get(`http://127.0.0.1:8000/api/doctors/search?q=${this.searchTerm}`, {
          headers: { Authorization: `Bearer ${this.token}` },
        })
        .then((response) => {
          this.searchResults = response.data;
          this.isSearching = true;
        })
        .catch((error) => {
          console.error(error);
        });
    },
    deleteDoctor(index, id) {
      axios
        .delete(`http://127.0.0.1:8000/api/doctors/${id}`, {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        })
        .then(() => {
          this.doctors.splice(index, 1);
        })
        .catch(() => {
          alert('Something wrong happend');
        });
    },
    editDoctor() {
      const formData = new FormData();
      if (this.$refs.imageInput.files[0]) {
        formData.append("image", this.$refs.imageInput.files[0]);
      }
      formData.append('data', JSON.stringify(this.doctor));

      axios
        .post(
          `http://127.0.0.1:8000/api/doctors/${this.editedDoctorId}`,
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${this.token}`,
            },
          }
        )
        .then((response) => {
          const updatedDoctor = response.data.data;
          this.doctors[this.editedDoctorIndex] = updatedDoctor;
        })
        .catch(() => {
          alert('Something wrong happend');
        })
        .finally(() => {
          this.isEditing = false;
        });
    },
  },
};
</script>

<style scoped>
.Admin-doctor-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 95vh;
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

.admin-doctors-dashboard {
  padding: 20px;
  justify-content: center;
  width: 500%;
}

.admin-dashboard {
  padding: 20px;
  height: 100%;
  margin-top: 15px;
}
.dashboard-tiles {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.dashboard-tile {
  background-color: #fff;

  border-radius: 10px;
  text-align: center;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  width: 24%;
  margin-right: -140px;
}
.edit-doctor-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #cccccc;
  border-radius: 5px;
  background-color: #f0e7ee;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
  margin-left: 5%;
  height: 100%;
}

.doctor-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 20px;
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

.update-button,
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

.update-button {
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
