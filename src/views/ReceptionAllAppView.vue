<template>
  <div class="Reception-all-app-view">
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
          Reception
        </h2>
        <ul style="list-style: none; padding: 0">
          <li style="margin-bottom: 10px; padding-top: 100px">
            <router-link
              to="/reception-home"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-home" style="margin-right: 10px"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/reception-profile"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-user" style="margin-right: 10px"></i>Profile
            </router-link>
          </li>
        </ul>
      </div>
      <div style="width: 78%; height: 90%; padding-left: 2%">
        <table
          class="table table-striped"
          style="width: 118%; margin-top: 5%; height: 20%"
        >
          <thead>
            <tr>
              <th>Appointment Number</th>
              <th>Patient Name</th>
              <th>Patient Address</th>
              <th>Patient Phone Number</th>
              <th>Department Name</th>
              <th>Doctor Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody v-if="!isSearching">
            <tr v-for="(appointment, index) in appointments" :key="index">
              <td>{{ appointment.id }}</td>
              <td>
                {{ appointment.patient.user.first_name }}
                {{ appointment.patient.user.last_name }}
              </td>
              <td>{{ appointment.patient.user.address }}</td>
              <td>{{ appointment.patient.user.phone }}</td>
              <td>{{ appointment.doctor.department.name }}</td>
              <td>
                {{ appointment.doctor.user.first_name }}
                {{ appointment.doctor.user.last_name }}
              </td>
              <td>{{ appointment.date }}</td>
              <td>{{ appointment.time }}</td>
              <td>
                {{ appointment.status }}
              </td>
              <td>
                <button
                  @click="visitedAppointment(index, appointment.id)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-check-circle"></i>
                </button>
                <button
                  @click="cancleAppointment(index, appointment.id)"
                  class="btn btn-danger"
                >
                  <i class="fas fa-times"></i>
                </button>
              </td>
            </tr>
          </tbody>
          <tbody v-if="isSearching">
            <tr v-for="(appointment, index) in searchResults" :key="index">
              <td>{{ appointment.id }}</td>
              <td>
                {{ appointment.patient.user.first_name }}
                {{ appointment.patient.user.last_name }}
              </td>
              <td>{{ appointment.patient.user.address }}</td>
              <td>{{ appointment.patient.user.phone }}</td>
              <td>{{ appointment.doctor.department.name }}</td>
              <td>
                {{ appointment.doctor.user.first_name }}
                {{ appointment.doctor.user.last_name }}
              </td>
              <td>{{ appointment.date }}</td>
              <td>{{ appointment.time }}</td>
              <td>
                {{ appointment.status }}
              </td>
              <td>
                <button
                  @click="visitedAppointment(index, appointment.id)"
                  class="btn btn-primary"
                >
                  <i class="fas fa-check-circle"></i>
                </button>
                <button
                  @click="cancleAppointment(index, appointment.id)"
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
  name: 'ReceptionAllAppView',
  data() {
    return {
      appointments: [],
      searchTerm: '',
      searchResults: [],
      isSearching: false,
    };
  },
  mounted() {
    const token = localStorage.getItem('token');
    axios
      .get('http://127.0.0.1:8000/api/appointments', {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })
      .then((response) => {
        this.appointments = response.data.data;
      })
      .catch(() => alert('Something wrong happend'));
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
          `http://127.0.0.1:8000/api/appointments/search?q=${this.searchTerm}`,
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
    cancleAppointment(index, id) {
      const token = localStorage.getItem('token');
      axios
        .get(`http://127.0.0.1:8000/api/appointments/cancel/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          this.appointments[index].status = 'canceled';
        })
        .catch(() => {
          alert('Something wrong happend');
        });
    },

    visitedAppointment(index, id) {
      const token = localStorage.getItem('token');
      axios
        .get(`http://127.0.0.1:8000/api/appointments/visited/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          this.appointments[index].status = 'visited';
        })
        .catch((e) => {
          console.log(e);
          alert('Something wrong happend');
        });
    },
  },
};
</script>

<style scoped>
.Reception-all-app-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 92.5vh;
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
  font-size: 36px;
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
.status-options {
  display: flex;
  flex-direction: column;
}

.status-options label {
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-bottom: 5px;
}

.status-options input[type='radio'] {
  margin-right: 5px;
}
</style>
