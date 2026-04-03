<template>
  <div class="Admin-reception-view">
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
              style="font-size: 21px; text-decoration: none; color: black"
            >
              <i class="fas fa-hospital" style="margin-right: 10px"></i
              >Dashboard
            </router-link>
          </li>
          <li style="margin-bottom: 10px; padding-top: 0px">
            <router-link
              to="/admin-home"
              class="menu-item"
              style="font-size: 21px; text-decoration: none; color: black"
            >
              <i class="fas fa-home" style="margin-right: 10px"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/admin-add-Reception"
              class="menu-item"
              style="font-size: 19px; text-decoration: none; color: black"
            >
              <i class="fas fa-user-plus" style="margin-right: 10px"></i>Add
              Reception
            </router-link>
          </li>
        </ul>
      </div>

      <div class="admin-dashboard">
        <div v-if="isEditing" class="edit-reception-form">
          <h2 style="text-align: center; padding: 0px">Edit Reception</h2>
          <form @submit.prevent="editReception" class="reception-form">
            <div class="form-group">
              <label for="phone">Phone Number:</label>
              <input
                type="tel"
                id="phone"
                v-model="reception.phone"
                placeholder="phone.."
                required
              />

              <label for="address">Address:</label>
              <input
                type="text"
                id="address"
                v-model="reception.address"
                placeholder="address.."
                required
              />
            </div>

            <div class="form-group">
              <label for="workDays">Work Days:</label>
              <select id="workDays" v-model="reception.working_days" required>
                <option value="STT">STT</option>
                <option value="MWS">MWS</option>
              </select>

              <label for="shift">Shift:</label>
              <select id="shift" v-model="reception.shift" required>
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
              <th>Shift</th>
              <th>Date Of Employment</th>
              <th>University Degree</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody v-if="!isSearching">
            <tr v-for="(reception, index) in receptions" :key="index">
              <td>{{ reception.user.first_name }}</td>
              <td>{{ reception.user.last_name }}</td>
              <td>
                <img
                  :src="reception.image"
                  alt="Doctor Image"
                  width="50"
                  height="50"
                />
              </td>
              <td>{{ reception.user.date_of_birth }}</td>
              <td>{{ reception.user.address }}</td>
              <td>{{ reception.user.phone }}</td>
              <td>{{ reception.user.gender }}</td>
              <td>{{ reception.working_days }}</td>
              <td>{{ reception.shift }}</td>
              <td>{{ getDateOnly(reception.user.created_at) }}</td>
              <td>{{ reception.university_degree }}</td>
              <td>
                <button
                  @click="toggleReceptionEdit(reception.id, index)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button @click="deleteReception(index)" class="btn btn-danger">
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
                  :src="user.reception.image"
                  alt="Doctor Image"
                  width="50"
                  height="50"
                />
              </td>
              <td>{{ user.date_of_birth }}</td>
              <td>{{ user.address }}</td>
              <td>{{ user.phone }}</td>
              <td>{{ user.gender }}</td>
              <td>{{ user.reception.working_days }}</td>
              <td>{{ user.reception.shift }}</td>
              <td>{{ getDateOnly(user.created_at) }}</td>
              <td>{{ user.reception.university_degree }}</td>
              <td>
                <button
                  @click="toggleReceptionEdit(user.id, index)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button @click="deleteReception(index)" class="btn btn-danger">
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
import axios from "axios";
export default {
  components: {},
  name: "AdminReceptionView",
  data() {
    return {
      isEditing: false,
      editedReceptionIndex: null,
      editedReceptionId: null,
      patientPercentage: 175,
      appointmentPercentage: 60,
      doctorPercentage: 15,
      receptionPercentage: 5,
      reception: { address: "", phone: "", working_days: "", shift: "" },
      receptions: [],
      selectedImage: null,
      searchTerm: "",
      searchResults: [],
      isSearching: false,
    };
  },
  mounted() {
    const token = localStorage.getItem("token");
    axios
      .get("http://127.0.0.1:8000/api/receptions", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        this.receptions = response.data.data;
      })
      .catch((e) => {
        console.log(e);
        alert("Something wrong happend");
      });
  },
  methods: {
    logout() {
      this.isLoading = true;
      const token = localStorage.getItem("token");
      axios
        .get("http://127.0.0.1:8000/api/auth/logout", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          if (response.status === 204) {
            localStorage.clear();
            this.$router.push("/login");
          }
        })
        .catch(() => {
          this.$router.push("/login");
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
    search() {
      const token = localStorage.getItem("token");
      axios
        .get(
          `http://127.0.0.1:8000/api/receptions/search?q=${this.searchTerm}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )
        .then((response) => {
          this.searchResults = response.data;
          this.isSearching = true;
          console.log(this.searchResults);
        })
        .catch(() => {});
    },
    getDateOnly(dateTime) {
      return dateTime.substring(0, 10);
    },
    toggleReceptionEdit(id, index) {
      this.editedReceptionIndex = index;
      const selectedReception = this.receptions[index];
      this.reception = {
        address: selectedReception.user.address,
        phone: selectedReception.user.phone,
        shift: selectedReception.shift,
        working_days: selectedReception.working_days,
      };
      this.selectedImage = selectedReception.image;
      this.editedReceptionId = id;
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
    deleteReception(index, id) {
      const token = localStorage.getItem("token");
      axios
        .delete(`http://127.0.0.1:8000/api/receptions/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then(() => {
          this.receptions.splice(index, 1);
        })
        .catch(() => {
          alert("Something wrong happend");
        });
    },
    editReception() {
      const token = localStorage.getItem("token");
      const formData = new FormData();

      if (this.$refs.imageInput.files[0]) {
        formData.append("image", this.$refs.imageInput.files[0]);
      }

      formData.append("data", JSON.stringify(this.reception));
      axios
        .post(
          `http://127.0.0.1:8000/api/receptions/${this.editedReceptionId}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .then((response) => {
          const updatedReception = response.data.data;
          this.receptions[this.editedReceptionIndex] = updatedReception;
        })
        .catch(() => {
          alert("Something wrong happend");
        })
        .finally(() => {
          this.isEditing = false;
        });
    },
  },
};
</script>

<style scoped>
.edit-reception-form {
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

.reception-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 15px;
}

.reception-form label {
  width: 45%;
  text-align: left;
  margin-right: 10px;
  font-weight: bold;
  color: #595656;
  font-size: 20px;
  padding: 10px;
}

.reception-form .image-label {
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

.reception-form .image-label img {
  max-width: 500%;
  max-height: 150px;
  object-fit: cover;
  border: 1px solid #ccc;
  border-radius: 3px;
  cursor: pointer;
}

.reception-form input[type="text"],
.reception-form input[type="date"],
.reception-form input[type="tel"],
.reception-form select,
.reception-form input[type="file"] {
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
.Admin-reception-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 93vh;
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
  font-family: "Lobster", cursive;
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

.admin-receptions-dashboard {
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
</style>
