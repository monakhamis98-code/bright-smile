<template>
  <div class="Reception-ok-view">
    <navbar-component />

    <div class="container">
      <sidebar-component :items="sidebarItems" :title="sidebarTitle" />

      <div class="dashboard" v-if="selectedDepartment === null">
        <h2 style="margin-top: 10px; padding-bottom: 0">Choose Department</h2>
        <div class="sections">
          <div
            v-for="department in departments"
            :key="department.id"
            class="section"
            @click="loadDoctors(department.id)"
          >
            <img
              :src="department.image"
              alt="department picture"
              style="
                width: 230px;
                height: 170px;
                object-fit: cover;
                display: block;
                border-radius: 10%;
                margin-top: 50px;
                padding-right: 10px;
              "
            />
            <p>{{ department.name }}</p>
          </div>
        </div>
      </div>

      <div
        class="doctorss"
        v-if="selectedDepartment !== null && selectedDoctor === null"
      >
        <div
          v-for="doctor in filteredDoctors"
          :key="doctor.id"
          class="doctorr"
          @click="loadDoctorSchedule(doctor.id)"
        >
          <img
            :src="doctor.image"
            alt="doctor picture"
            style="
              width: 220px;
              height: 200px;
              object-fit: cover;
              display: block;
              border-radius: 10%;
              margin-top: 50px;
              padding-right: 10px;
            "
          />
          <p>{{ doctor.user.first_name }} {{ doctor.user.last_name }}</p>
        </div>
        <button
          @click="closePopup"
          style="top: 0; left: 0; padding-bottom: 0; margin-left: 95%"
        >
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>

      <div
        class="schedule" style="background-color: rgb(175, 231, 234);"
        v-if="selectedDoctor !== null && selectedDepartment !== null"
      >
        <h2> Doctor's Schedule</h2>
        <div class="container text-center" style="justify-content: center; ">
          <div
            v-for="(times, day) in availableAppointments"
            :key="day"
            class="card mb-3"
          >
            <div class="card-header">
              <h2>{{ day }}</h2>
            </div>
            <ul class="list-group list-group-flush">
              <li
                v-for="time in times"
                :key="time"
                :class="{
                  'selected-time': time == selectedtime && day == selectDay,
                  'list-group-item schedule-time': true,
                }"
                style="cursor: pointer"
                @click="setTimeAndDay(time, day)"
              >
                {{ time }}
              </li>
            </ul>
          </div>
        </div>

        <div>
          <button @click="confirmBooking" class="btn btn-primary btn-lg">
            Confirmation
          </button>

          <div v-if="bookingConfirmed" class="popup">
            <div class="popup-content">
              <button @click="closePopup" style="float: right;">X</button> <br>
              <img src="../assets/app2.jpg" alt="Insurance companies" style="width: 300px; height: 200px; justify-content: center;" />
              <p style="font-size: 30px;">Your reservation was completed successfully...</p>
              <i class="fas fa-check-circle fa-3x"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
import SidebarComponent from '@/components/SidebarComponent.vue';
import axios from 'axios';
export default {
  components: { NavbarComponent, SidebarComponent },
  name: 'ReceptionDepartmentView',
  data() {
    const sidebarItems = [
      { id: 1, to: '/patient-home', icon: 'fas fa-home', name: 'Home' },
      { id: 2, to: '/patient-profile', icon: 'fas fa-user', name: 'Profile' },
    ];
    const sidebarTitle = 'Patient';
    return {
      sidebarItems,
      sidebarTitle,
      selectedDepartment: null,
      selectedDoctor: null,
      selectedtime: null,
      selectDay: null,
      bookingConfirmed: false,
      bookingConfirmedMessage: '',
      doctors: [],
      departments: [],
      availableAppointments: {},
    };
  },

  mounted() {
    axios.get('http://127.0.0.1:8000/api/departments').then((response) => {
      const fetchedDepartments = response.data.data;
      this.departments = fetchedDepartments;
    });

    axios.get('http://127.0.0.1:8000/api/doctors').then((response) => {
      this.doctors = response.data.data;
    });
  },

  computed: {
    filteredDoctors() {
      return this.doctors.filter(
        (doctor) => doctor.department_id === this.selectedDepartment
      );
    },
  },

  methods: {
    loadDoctors(sectionId) {
      this.selectedDepartment = sectionId;
    },
    loadDoctorSchedule(doctorId) {
      const token = localStorage.getItem('token');
      axios
        .get(
          `http://127.0.0.1:8000/api/appointments/available/doctors/${doctorId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )
        .then((response) => {
          const appointments = response.data.appointments;
          this.availableAppointments = appointments;
        })
        .catch((e) => {
          console.log(e);
        });
      this.selectedDoctor = doctorId;
    },
    setTimeAndDay(time, day) {
      this.selectedtime = time;
      this.selectDay = day;
    },
    confirmBooking() {
      const data = {
        department_id: this.selectedDepartment,
        doctor_id: this.selectedDoctor,
        appointment_date: this.getDateByDayName(this.selectDay),
        appointment_time: this.selectedtime,
        patient_email: this.$store.state.patientEmail,
      };
      this.bookingConfirmed = true;

      const token = localStorage.getItem('token');
      axios
        .post('http://127.0.0.1:8000/api/receptions/appointments', data, {
          headers: { Authorization: `Bearer ${token}` },
        })
        .then(() => {
          this.bookingConfirmedMessage =
            'Your reservation was completed successfully...';
        })
        .catch((e) => {
          this.bookingConfirmedMessage = e.response.data.message;
        });
    },
    closePopup() {
      this.bookingConfirmed = false;
      this.selectedDepartment = null;
      this.selectedDoctor = null;
      this.selectDay = null;
      this.selectedtime = null;
      this.bookingConfirmedMessage = null;
      this.$router.push('/reception-make-app');
    },
    formatDate(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    getDateByDayName(dayName) {
      const days = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ];
      const currentDate = new Date();
      const currentDay = currentDate.getDay();
      const targetDay = days.indexOf(dayName);

      let daysUntilTarget = targetDay - currentDay;
      if (daysUntilTarget <= 0) {
        daysUntilTarget += 7;
      }

      const nextDate = new Date(currentDate);
      nextDate.setDate(currentDate.getDate() + daysUntilTarget);

      return this.formatDate(nextDate);
    },
  },
};
</script>
<style scoped>
.selected-time {
  background: #0d6efd;
}
.schedule-time {
  font-size: large;
  font-weight: 600;
  color: black;
}
.schedule-time:hover {
  background: rgb(164, 243, 255);
  font-size: xx-large;
  color: black;
}

.appointment-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.appointment-table th,
.appointment-table td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: center;
}

.appointment-table th {
  background-color: #f2f2f2;
  font-weight: bold;
}

.appointment-table td ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.appointment-table td li {
  margin: 4px 0;
}
.schedule {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  margin: 0 auto;
  background-color: #ffff;
  width: 100vw;
  padding: 30px;
}
.Reception-ok-view {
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

.dashboard {
  text-align: center;

  background-color: #ffff;
  margin-left: 50px;
}

.sections {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
}

.section {
  margin: 10px;
  cursor: pointer;
}

.doctorss {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  background-color: aquamarine;
  position: absolute; 
  top: 0; 
  left: 0; 
  right: 0; 
  bottom: 0; 
  z-index: 1; 
  width: 70%; 
  height: 100%;
  margin-left: 23.5%;
}

.doctorr {
  margin: 10px;
  cursor: pointer;
  margin-top: 50px;
}


.days {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.day {
  margin: 5px;
  cursor: pointer;
}

table {
  width: 100%;
}

table th,
table td {
  padding: 8px;
}

.confirmation {
  margin-top: 20px;
}

.popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); 
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999; 
}

.popup-content {
  background-color: white;
  padding: 20px;
  border-radius: 5px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
  max-width: 400px; 
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
}
</style>
