<template>
  <div class="Admin-dashboard-view">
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
              to="/admin-profile"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-user" style="margin-right: 10px"></i>Profile
            </router-link>
          </li>
        </ul>
      </div>
      <div style="margin-left: 2%; width: 250%">
        <div class="admin-dashboard">
          <div class="dashboard-tiles">
            <div class="dashboard-tile" style="background-color: #ffa07a">
              <i class="fas fa-users" style="font-size: 300%"></i>
              <h3>Patients</h3>
              <p style="font-size: 200%">{{ patientPercentage }}</p>
            </div>
            <div class="dashboard-tile" style="background-color: #98fb98">
              <i class="fas fa-calendar-alt" style="font-size: 300%"></i>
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
          <div class="revenue-chart">
            <canvas ref="chartCanvas"></canvas>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.Admin-dashboard-view {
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

.admin-dashboard {
  background-color: #f5f5f5;
  padding: 20px;
  height: 100%;
  margin-top: 10px;
}
.dashboard-tiles {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.dashboard-tile {
  background-color: #fff;
  padding: 10px;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  width: 23%;
}

.revenue-chart {
  background-color: #fff;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  width: 100%;
  height: 68%;
}
</style>

<script>
import Chart from 'chart.js/auto';
import NavbarComponent from '@/components/NavbarComponent.vue';
export default {
  components: { NavbarComponent },
  name: 'AdminDashboardView',
  data() {
    return {
      searchQuery: '', 
      patientPercentage: 175, 
      appointmentPercentage: 60,
      doctorPercentage: 15,
      receptionPercentage: 5,
      chart: null,
    };
  },
  mounted() {
    this.renderChart();
  },

  methods: {
    performSearch() {
      console.log('Performing search with query:', this.searchQuery);
    },
    goBack() {
      window.history.back(); 
    },
    renderChart() {
      const chartCanvas = this.$refs.chartCanvas;
      const ctx = chartCanvas.getContext('2d');

      // بناء المخطط هنا
      this.chart = new Chart(ctx, {
        type: 'line', //  تغيير نوع المخطط   (line, bar, pie)
        data: {
          labels: [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
          ],

          datasets: [
            {
              label: 'Account Information',
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1,
              data: [10000, 12000, 15000, 14000, 16000, 18000, 20000], // قم بتوفير بيانات الإيرادات هنا
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            x: {
              beginAtZero: true,
            },
            y: {
              beginAtZero: true,
            },
          },
        },
      });
    },
  },
};
</script>
