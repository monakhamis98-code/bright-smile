<template>
  <div class="Doctor-home-view">
    <navbar-component />

    <div class="container">
      <sidebar-component :items="sidebarItems" :title="sidebarTitle" />

      <div class="d-grid gap-2 col-6 mx-auto text-center">
        <div>
          <table class="table table-bordered">
            <thead>
              <tr>
                <th>Sunday<br />10:00am-8:00pm</th>
                <th>Monday<br />holiday</th>
                <th>Tuesday<br />10:00am-8:00pm</th>
                <th>Wednesday<br />holiday</th>
                <th>Thursday<br />10:00am-8:00pm</th>
                <th>Friday<br />holiday</th>
                <th>Saturday<br />holiday</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(week, weekIndex) in calendar" :key="weekIndex">
                <td
                  v-for="(day, dayIndex) in week"
                  :key="dayIndex"
                  :class="{ 'doctor-day': isDoctorDay(day) }"
                >
                  {{ day || '' }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <router-link to="/doctor-appointment" class="btn btn-primary btn-lg">
          <i class="fas fa-calendar-check fa-lg icon-before-text"></i> My
          Appointments
        </router-link>
        <router-link to="/doctor-medical-record" class="btn btn-primary btn-lg">
          <i class="fas fa-file-medical fa-lg icon-before-text"></i>Medical
          Records
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
import SidebarComponent from '@/components/SidebarComponent.vue';
export default {
  components: { NavbarComponent, SidebarComponent },
  name: 'DoctorHomeView',
  data() {
    const sidebarItems = [
      { id: 1, to: '/doctor-home', icon: 'fas fa-home', name: 'Home' },
      { id: 2, to: '/doctor-profile', icon: 'fas fa-user', name: 'Profile' },
    ];
    const sidebarTitle = 'Doctor';
    return {
      calendar: [],
      doctorDays: [],
      user: {},
      sidebarItems,
      sidebarTitle,
    };
  },

  mounted() {
    let user = localStorage.getItem('user');
    user = JSON.parse(user);
    this.user = user;
    this.doctorDays = this.getDoctorDays();
  },
  created() {
    this.generateCalendar();
  },

  methods: {
    generateCalendar() {
      const startDate = new Date();
      startDate.setDate(1);
      const nextMonth = new Date(startDate);
      nextMonth.setMonth(nextMonth.getMonth() + 1);
      nextMonth.setDate(0);
      const daysInCurrentMonth = nextMonth.getDate();
      let currentDay = startDate.getDate();
      const calendar = [];

      while (currentDay <= daysInCurrentMonth) {
        const week = [];
        for (let i = 0; i < 7; i++) {
          if (currentDay <= daysInCurrentMonth) {
            week.push(currentDay);
            currentDay++;
          } else {
            week.push('');
          }
        }
        calendar.push(week);
      }

      this.calendar = calendar;
    },
    getDoctorDays() {
      if (this.user.doctor.working_days === 'STT') {
        return ['Sunday', 'Tuesday', 'Thursday'];
      } else {
        return ['Monday', 'Wednesday', 'Saturday'];
      }
    },
    isDoctorDay(day) {
      const currentDate = new Date();
      currentDate.setDate(day);
      const daysOfWeek = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ];

      const currentDayName = daysOfWeek[currentDate.getDay()];

      if (day !== '') {
        return this.doctorDays.includes(currentDayName);
      }
      return false;
    },
  },
};
</script>

<style scoped>
.Doctor-home-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 92vh;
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

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  margin-left: 20px;
  background-color: #f2f2f2;
}

th,
td {
  border: 1px solid #ccc;
  text-align: center;
  padding: 10px;
  border-radius: 50%;
}

th {
  background-color: #f2f2f2;
}

.doctor-day {
  background-color: rgb(164, 243, 255);
  border-radius: 50%;
}

.buttons-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: white;
  color: black;
  padding: 20px;
  min-width: 200px;
}

.d-grid {
  background-color: white;
  padding: 50px;
  width: 1000px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.btn-primary {
  background-color: white;
  color: blue;
  border: 2px solid blue;
  border-radius: 10px;
  font-size: 50px;
  margin: 10px;
  padding: 10px 20px;
  display: flex;
  height: 70%;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease-in-out;
}

.btn-primary:hover {
  background-color: blue;
  color: white;
  box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.2);
}

.icon-before-text {
  margin-right: 80px;
  justify-content: flex-start;
  font-size: 1.5em;
}
</style>
