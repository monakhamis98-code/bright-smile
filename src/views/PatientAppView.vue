<template>
  <div class="Patient-app-view">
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
      <sidebar-component :items="sidebarItems" :title="sidebarTitle" />
      <div
        class="container d-flex align-items-center justify-content-center min-vh-100"
        v-if="!appointments"
      >
        <p class="no-content">No Appointment's Found</p>
      </div>
      <div style="width: 78%; height: 90%; padding-left: 2%" v-else>
        <table
          class="table table-striped"
          style="width: 118%; margin-top: 5%; height: 10%"
        >
          <thead>
            <tr>
              <th>Appointment Number</th>
              <th>Department Name</th>
              <th>Doctor Name</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody v-if="!isSearching">
            <tr v-for="appointment in appointments" :key="appointment.id">
              <td>{{ appointment.id }}</td>
              <td>{{ appointment.doctor.department.name }}</td>
              <td>
                {{ appointment.doctor.user.first_name }}
                {{ appointment.doctor.user.last_name }}
              </td>
              <td>{{ appointment.date }}</td>
              <td>{{ appointment.time }}</td>
              <td>{{ appointment.status }}</td>
            </tr>
          </tbody>
          <tbody v-if="isSearching">
            <tr v-for="appointment in searchResults" :key="appointment.id">
              <td>{{ appointment.id }}</td>
              <td>{{ appointment.doctor.department.name }}</td>
              <td>
                {{ appointment.doctor.user.first_name }}
                {{ appointment.doctor.user.last_name }}
              </td>
              <td>{{ appointment.date }}</td>
              <td>{{ appointment.time }}</td>
              <td>{{ appointment.status }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import SidebarComponent from '@/components/SidebarComponent.vue';
import axios from 'axios';

export default {
  components: { SidebarComponent },
  name: 'PatientAppView',
  data() {
    const sidebarItems = [
      { id: 1, to: '/patient-home', icon: 'fas fa-home', name: 'Home' },
      { id: 2, to: '/patient-profile', icon: 'fas fa-user', name: 'Profile' },
    ];
    const sidebarTitle = 'Patient';
    const appointments = [];
    return {
      sidebarItems,
      sidebarTitle,
      appointments,
      searchTerm: '',
      searchResults: [],
      isSearching: false,
      isLoading: false,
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
      .catch((e) => console.log(e));
  },
  methods: {
    search() {
      const token = localStorage.getItem('token');
      axios
        .get(
          `http://127.0.0.1:8000/api/appointments/search?q=${this.searchTerm}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )
        .then((response) => {
          this.searchResults = response.data;
          this.isSearching = true;
        })
        .catch((error) => {
          console.error(error);
        });
    },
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
.no-content {
  text-align: center;
  font-size: 36px;
  padding: 20px;
  width: 100vw;
}
.Patient-app-view {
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

h2 {
  margin-top: 0;
  font-family: 'Lobster', cursive;
  font-size: 36px;
  padding: 20px;
}
</style>
