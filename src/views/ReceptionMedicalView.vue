<template>
  <div class="Reception-madical-view">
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
          style="width: 118%; margin-top: 5%; height: 10%"
        >
          <thead>
            <tr>
              <th>Record Number</th>
              <th>Doctor Name</th>
              <th>Patient Name</th>
              <th>Date</th>
              <th>Diagnosis</th>
              <th>Treatment</th>
            </tr>
          </thead>
          <tbody v-if="!isSearching">
            <tr v-for="(record, index) in records" :key="index">
              <td>{{ record.id }}</td>
              <td>
                {{ record.appointment[0].doctor.user.first_name }}
                {{ record.appointment[0].doctor.user.last_name }}
              </td>
              <td>
                {{ record.appointment[0].patient.user.first_name }}
                {{ record.appointment[0].patient.user.last_name }}
              </td>
              <td>{{ getDateOnly(record.created_at) }}</td>
              <td>{{ record.diagnosis }}</td>
              <td>{{ record.treatment }}</td>
            </tr>
          </tbody>
          <tbody v-if="isSearching">
            <tr v-for="(record, index) in searchResults" :key="index">
              <td>{{ record.id }}</td>
              <td>
                {{ record.appointment[0].doctor.user.first_name }}
                {{ record.appointment[0].doctor.user.last_name }}
              </td>
              <td>
                {{ record.appointment[0].patient.user.first_name }}
                {{ record.appointment[0].patient.user.last_name }}
              </td>
              <td>{{ getDateOnly(record.created_at) }}</td>
              <td>{{ record.diagnosis }}</td>
              <td>{{ record.treatment }}</td>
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
  name: 'ReceptionMedicalView',
  data() {
    return {
      records: [],
      searchTerm: '',
      searchResults: [],
      isSearching: false,
    };
  },
  mounted() {
    const token = localStorage.getItem('token');
    axios
      .get('http://127.0.0.1:8000/api/medical_records', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        this.records = response.data.data;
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
          `http://127.0.0.1:8000/api/medical_records/search?q=${this.searchTerm}`,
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
  },
};
</script>

<style scoped>
.Reception-madical-view {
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
</style>
