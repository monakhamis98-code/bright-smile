<template>
  <div class="Admin-department-view">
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
              style="font-size: 22px; text-decoration: none; color: black"
            >
              <i class="fas fa-hospital" style="margin-right: 10px"></i
              >Dashboard
            </router-link>
          </li>
          <li style="margin-bottom: 10px; padding-top: 0px">
            <router-link
              to="/admin-home"
              class="menu-item"
              style="font-size: 22px; text-decoration: none; color: black"
            >
              <i class="fas fa-home" style="margin-right: 10px"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/admin-add-department"
              class="menu-item"
              style="font-size: 19px; text-decoration: none; color: black"
            >
              <i class="fas fa-user-plus" style="margin-right: 10px"></i>Add
              Department
            </router-link>
          </li>
        </ul>
      </div>

      <div class="admin-dashboard">
        <div v-if="isEditing" class="edit-department-form">
          <h2 style="text-align: center">Edit Department</h2>
          <form @submit.prevent="editDepartment" class="department-form">
            <div class="form-group">
              <label for="number">Department Number:</label>
              <input
                type="number"
                id="number"
                v-model="department.number"
                placeholder="Department Number.."
                required
              />

              <label for="name">Department Name:</label>
              <input
                type="text"
                id="name"
                v-model="department.name"
                placeholder="Department Name.."
                required
              />
            </div>

            <div class="form-group" style="justify-content: center;">
              <label for="phone">Phone :</label>
              <input
                type="tel"
                id="phone"
                v-model="department.phone"
                placeholder="phone.."
                required
              />
            </div>

            <div class="form-group" style="justify-content: center">
              <label for="image" class="image-label">
                <div class="image-upload-preview" v-if="selectedImage">
                  <img
                    :src="selectedImage"
                    alt="Department image"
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
              <button type="submit" class="update-button">update</button>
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
          style="width: 118%"
        >
          <thead>
            <tr>
              <th>Department Number</th>
              <th>Department Name</th>
              <th>Image</th>
              <th>Creation Date</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody v-if="!isSearching">
            <tr v-for="(department, index) in departments" :key="index">
              <td>{{ department.number }}</td>
              <td>{{ department.name }}</td>
              <td>
                <img
                  :src="department.image"
                  alt="Department Image"
                  width="50"
                  height="50"
                />
              </td>
              <td>{{ getDateOnly(department.created_at) }}</td>
              <td>{{ department.phone }}</td>
              <td>
                <button
                  @click="toggleDepartmentEdit(department.id, index)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  @click="deleteDepartment(index, department.id)"
                  class="btn btn-danger"
                >
                  <i class="fas fa-times"></i>
                </button>
              </td>
            </tr>
          </tbody>
          <tbody v-if="isSearching">
            <tr v-for="(department, index) in searchResults" :key="index">
              <td>{{ department.number }}</td>
              <td>{{ department.name }}</td>
              <td>
                <img
                  :src="department.image"
                  alt="Department Image"
                  width="50"
                  height="50"
                />
              </td>
              <td>{{ getDateOnly(department.created_at) }}</td>
              <td>{{ department.phone }}</td>
              <td>
                <button
                  @click="toggleDepartmentEdit(department.id, index)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  @click="deleteDepartment(index, department.id)"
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
  name: 'AdminDepartmentView',
  data() {
    return {
      patientPercentage: 175,
      appointmentPercentage: 60,
      doctorPercentage: 15,
      receptionPercentage: 5,
      departments: [],
      department: {
        number: '',
        name: '',
        phone: '',
      },
      selectedImage: null,
      editedDepartmentId: null,
      editedDepartmentIndex: null,
      isEditing: false,
      searchTerm: '',
      searchResults: [],
      isSearching: false,
    };
  },
  mounted() {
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
    search() {
      const token = localStorage.getItem('token');
      axios
        .get(
          `http://127.0.0.1:8000/api/departments/search?q=${this.searchTerm}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .then((response) => {
          this.searchResults = response.data;
          this.isSearching = true;
        })
        .catch(() => {});
    },
    getDateOnly(dateTime) {
      return dateTime.substring(0, 10);
    },
    toggleDepartmentEdit(id, index) {
      this.editedDepartmentIndex = index;
      const selectedDepartment = this.departments[index];
      this.department = {
        name: selectedDepartment.name,
        phone: selectedDepartment.phone,
        number: selectedDepartment.number,
      };
      this.selectedImage = selectedDepartment.image;
      this.editedDepartmentId = id;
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
    deleteDepartment(index, id) {
      const token = localStorage.getItem('token');
      axios
        .delete(`http://127.0.0.1:8000/api/departments/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          this.departments.splice(index, 1);
        })
        .catch(() => {
          alert('Something wrong happend');
        });
    },
    editDepartment() {
      const token = localStorage.getItem('token');

      const formData = new FormData();
      if (this.$refs.imageInput.files[0]) {
        formData.append('image', this.$refs.imageInput.files[0]);
      }
      formData.append('data', JSON.stringify(this.department));

      axios
        .post(
          `http://127.0.0.1:8000/api/departments/${this.editedDepartmentId}`,
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .then((response) => {
          const updatedDepartment = response.data.data;
          this.departments[this.editedDepartmentIndex] = updatedDepartment;
        })
        .catch(() => {
          alert('Something wrong happend');
        })
        .finally(() => {
          this.department = { number: '', name: '', phone: '' };
          this.selectedImage = null;
          this.isEditing = false;
        });
    },
  },
};
</script>

<style scoped>
.edit-department-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f0e7ee;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
  margin-left: 5%;
  height: 100%;
}

.department-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 15px;
}

.department-form label {
  width: 45%;
  text-align: left;
  margin-right: 10px;
  font-weight: bold;
  color: #595656;
  font-size: 20px;
  padding: 10px;
}

.department-form .image-label {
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

.department-form .image-label img {
  max-width: 500%;
  max-height: 150px;
  object-fit: cover;
  border: 1px solid #ccc;
  border-radius: 3px;
  cursor: pointer;
}

.department-form input[type='text'],
.department-form input[type='date'],
.department-form input[type='tel'],
.department-form input[type='number'],
.department-form input[type='file'] {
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

.update-button:hover,
.cancel-button:hover {
  border: 5px solid rgb(221, 221, 232);
}
.Admin-department-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 130vh;
  margin-top: -1.7%;
}

.container {
  flex-grow: 1;
  display: flex;
  margin-right: 10%;
}

.sidebar {
  background-color: white; 
  color: black;
  padding: 20px;
  min-width: 220px;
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

.admin-departments-dashboard {
  padding: 20px;
  justify-content: center;
  width: 500%;
}

.admin-dashboard {
  padding: 20px;
  height: 100%;
  width: 1000%;
  margin-top: 20px;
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
</style>
