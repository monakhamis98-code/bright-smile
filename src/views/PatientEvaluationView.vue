<template>
  <div class="Patient-evaluation-view">
    <navbar-component />

    <div class="container">
      <div class="sidebar">
        <h2 style="font-size: 30px; font-weight: bold; text-align: center">
          Patient
        </h2>
        <ul style="list-style: none; padding: 0">
          <li style="margin-bottom: 10px; padding-top: 100px">
            <router-link
              to="/patient-home"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-home" style="margin-right: 10px"></i>Home
            </router-link>
          </li>
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/patient-profile"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-user" style="margin-right: 10px"></i>Profile
            </router-link>
          </li>
        </ul>
      </div>
      <div class="patient-evaluation">
        <h2 style="color: white">Patient Evaluation</h2>
        <div class="rating">
          <i
            v-for="star in stars"
            :key="star"
            @click="rate(star)"
            :class="{
              'fas fa-star': star <= rating,
              'far fa-star': star > rating,
            }"
          ></i>
        </div>
        <div class="comment">
          <textarea
            v-model="comment"
            rows="4"
            placeholder="Describe your experience here..."
          ></textarea>
        </div>
        <button class="btn btn-primary custom-button" @click="submitEvaluation">
          Submit Evaluation
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
import axios from 'axios';
export default {
  components: { NavbarComponent },
  name: 'PatientEvaluationView',
  data() {
    return {
      rating: 0,
      stars: [1, 2, 3, 4, 5],
      comment: '',
    };
  },

  methods: {
    performSearch() {
      console.log('Performing search with query:', this.searchQuery);
    },
    goBack() {
      window.history.back();
    },
    rate(star) {
      this.rating = star;
    },
    submitEvaluation() {
      const token = localStorage.getItem('token');
      const data = {
        content: this.comment,
        evaluation: this.rating,
      };
      axios
        .post('http://127.0.0.1:8000/api/comments', data, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          this.rating = 0;
          this.comment = '';
          console.log(response);
        })
        .catch((e) => console.log(e));
    },
  },
};
</script>

<style scoped>
.Patient-evaluation-view {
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

.patient-evaluation {
  text-align: center;
  width: 50%;
  margin: 0 auto;
  padding: 30px;
  background-color: #d1cece;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.9);
}

.rating {
  font-size: 50px;
  margin-bottom: 10px;
  padding: 10px;
}

.rating i {
  cursor: pointer;
  margin-right: 5px;
  color: #f0c00a;
}

.comment textarea {
  width: 100%;
  padding: 15px;
  margin-bottom: 10px;
  border-radius: 5px;
}
.custom-button {
  background-color: white; 
  color: #007bff; 
  border-color: #007bff; 
  font-size: 24px; 
  padding: 15px 30px; 
}

.custom-button:active {
  background-color: #007bff; 
  color: white; 
}
</style>
