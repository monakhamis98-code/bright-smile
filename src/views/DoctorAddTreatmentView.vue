<!-- <template>
    <div class="Doctor-add-treatment-view">
        
          <nav class="navbar navbar-light bg-light" style="height: 11%;">
            <div class="container-fluid">
              <router-link to="/" class="navbar-brand me-2">
                <h6>
                  <i class="fas fa-tooth"></i>
                  BrightSmile
                </h6>
              </router-link>
              <form class="d-flex" @submit.prevent="performSearch">
          <input class="form-control me-2" type="search" v-model="searchQuery" placeholder="Search" aria-label="Search">
          <button class="btn btn-outline-success" type="submit">Search</button>
        </form>
        <button class="btn btn-outline-danger ml-auto" @click="goBack">Logout</button>
    
            </div>
          </nav>
      
          <div class="container">
      <div class="sidebar">
        <h2 style="font-size: 30px; font-weight: bold; text-align: center;">Doctor</h2>
        <ul style="list-style: none; padding: 0;">
          <li style="margin-bottom: 10px;padding-top: 100px;">
            <router-link to="/doctor-home" class="menu-item" style="font-size: 25px; text-decoration: none; color: black;">
              <i class="fas fa-home" style="margin-right: 10px;"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px;">
            <router-link to="/doctor-profile" class="menu-item" style="font-size: 25px; text-decoration: none; color: black;">
              <i class="fas fa-user" style="margin-right: 10px;"></i>Profile
            </router-link>
          </li>
        </ul>
      </div>
      
     
    <div class="treatment-chart">
      <canvas ref="chartCanvas"></canvas>
    </div>
   
    
    
 
    </div> 
    
      </div>
    
      </template>
    
    
    <style scoped>
      
    .Doctor-add-treatment-view{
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
      background-color: white; /* تغيير لون الخلفية إلى اللون الأزرق */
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

    .treatment-chart {
  width: 80%;
  margin: 0 auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
  justify-content: center;
  margin-top: 15px;
}

canvas {
  max-width: 100%;
  height: auto;
  justify-content: center;
}
    
    
    </style>
    
    
      
     
    <script>
    import Chart from "chart.js/auto";
    export default {
      name: 'DoctorAddTreatmentView',
      data() {
        return {
            improvementPercentage: 50, // نسبة التحسن
            declinePercentage: 10, // نسبة التراجع
          searchQuery: '', 
         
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
        window.history.back(); // يرجع إلى الصفحة السابقة في تاريخ التصفح
      },
      renderChart() {
      const chartCanvas = this.$refs.chartCanvas;
      const ctx = chartCanvas.getContext('2d');

      // بناء المخطط هنا
      this.chart = new Chart(ctx, {
        type: 'bar', // يمكنك تغيير نوع المخطط حسب احتياجاتك (line, bar, pie, إلخ)
        data: {
  labels: ['مراجعة 1', 'مراجعة 2', 'مراجعة 3', '4 مراجعة', '5 مراجعة', '5 مراجعة'],
  datasets: [
    {
      label: ' نسبة التحسن',
      backgroundColor: 'rgba(75, 192, 192, 0.2)',
      borderColor: 'rgba(75, 192, 192, 1)',
      borderWidth: 1,
      data: [
        this.improvementPercentage, // استخدام متغير نسبة التحسن
        // ... باقي القيم
      ],
      yAxisID: 'percentage',
    },
    {
      label: 'نسبة التراجع',
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      borderColor: 'rgba(255, 99, 132, 1)',
      borderWidth: 1,
      data: [
        this.declinePercentage, // استخدام متغير نسبة التراجع
        // ... باقي القيم
      ],
      yAxisID: 'percentage',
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
    percentage: {
      beginAtZero: true,
      max: 100, // تعيين القيمة القصوى للمحور Y
      ticks: {
        callback: (value) => `${value}%`, // إضافة رمز "%" إلى القيم
      },
    },
  },
},
      });
    },
  

    
  },
};
</script>
     -->
