<template>
  <div class="Doctor-medical-view">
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
          Doctor
        </h2>
        <ul style="list-style: none; padding: 0">
          <li style="margin-bottom: 10px; padding-top: 100px">
            <router-link
              to="/doctor-home"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-home" style="margin-right: 10px"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/doctor-profile"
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
              <td>
                {{ record.diagnosis }} <br />

                <button
                  @click="displayDiagnosis(record.id, index)"
                  style="background-color: aqua; border-radius: 3px"
                >
                  Update
                </button>
              </td>
              <td>
                {{ record.treatment }} <br />
                <button
                  @click="displayTreatment(record.id, index)"
                  style="background-color: aqua; border-radius: 3px"
                >
                  Update
                </button>
              </td>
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
              <td>
                {{ record.diagnosis }} <br />

                <button
                  @click="displayDiagnosis(record.id, index)"
                  style="background-color: aqua; border-radius: 3px"
                >
                  Update
                </button>
              </td>
              <td>
                {{ record.treatment }} <br />
                <button
                  @click="displayTreatment(record.id, index)"
                  style="background-color: aqua; border-radius: 3px"
                >
                  Update
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="showDiagnosisPopup">
          <div class="popup">
            <h2>Add Diagnosis</h2>
            <textarea
              v-model="diagnosis"
              style="background-size: 50%"
            ></textarea>
            <button
              @click="saveDiagnosis"
              style="background-color: rgb(255, 17, 0); border-radius: 3px"
            >
              Save
            </button>
            <button
              @click="closeDiagnosisPopup"
              style="background-color: rgb(108, 111, 111); border-radius: 3px"
            >
              Close
            </button>
          </div>
        </div>
        <div v-if="showTreatmentPopup">
          <div class="popup">
            <h2>Add Treatment</h2>
            <textarea
              v-model="treatment"
              style="background-size: 50%"
            ></textarea>
            <button
              @click="saveTreatment"
              style="background-color: rgb(255, 17, 0); border-radius: 3px"
            >
              Save
            </button>
            <button
              @click="closeTreatmentPopup"
              style="background-color: rgb(108, 111, 111); border-radius: 3px"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
export default {
  components: {},
  name: 'DoctorMedicalView',
  data() {
    return {
      records: [],
      showDiagnosisPopup: false,
      showTreatmentPopup: false,
      diagnosis: '',
      treatment: '',
      editedRecordId: null,
      editedRecordIndex: null,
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
    search() {
      const token = localStorage.getItem('token');
      axios
        .get(
          `http://127.0.0.1:8000/api/medical_records/search?q=${this.searchTerm}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        )
        .then((response) => {
          this.searchResults = response.data;
          console.log(this.searchResults);
          this.isSearching = true;
        })
        .catch(() => {});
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
    displayDiagnosis(id, index) {
      this.editedRecordIndex = index;
      this.editedRecordId = id;
      this.showDiagnosisPopup = true;
    },
    getDateOnly(dateTime) {
      return dateTime.substring(0, 10);
    },
    saveDiagnosis() {
      const token = localStorage.getItem('token');
      const editedData = {
        diagnosis: this.diagnosis,
        treatment: this.treatment,
      };
      axios
        .put(
          `http://127.0.0.1:8000/api/medical_records/${this.editedRecordId}`,
          editedData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )
        .then((response) => {
          const updatedDiagnosis = response.data.data.diagnosis;
          this.records[this.editedRecordIndex].diagnosis = updatedDiagnosis;
        })
        .catch(() => {
          alert('Something wrong happend');
        })
        .finally(() => {
          this.diagnosis = '';
        });
      this.closeDiagnosisPopup();
    },
    closeDiagnosisPopup() {
      this.showDiagnosisPopup = false;
    },
    displayTreatment(id, index) {
      this.editedRecordIndex = index;
      this.editedRecordId = id;
      this.showTreatmentPopup = true;
    },

    saveTreatment() {
      const token = localStorage.getItem('token');
      const editedData = {
        diagnosis: this.diagnosis,
        treatment: this.treatment,
      };
      axios
        .put(
          `http://127.0.0.1:8000/api/medical_records/${this.editedRecordId}`,
          editedData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )
        .then((response) => {
          const updatedTreatment = response.data.data.treatment;
          this.records[this.editedRecordIndex].treatment = updatedTreatment;
        })
        .catch(() => {
          alert('Something wrong happend');
        })
        .finally(() => {
          this.treatment = '';
        });
      this.closeTreatmentPopup();
    },
    closeTreatmentPopup() {
      this.showTreatmentPopup = false;
    },
  },
};
</script>

<style scoped>
.Doctor-medical-view {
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

.popup {
  background-color: #fff;
  border: 3px solid #ccc;
  height: 25%;
  width: 40%;
  border-radius: 5px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.2);
  justify-content: center;
  z-index: 999;
  display: flex;
  align-items: center;
  position: fixed;
}
</style>
