<template>
  <div class="Reviews-view">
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
      
      <div class="comment-evaluation" style="background-color: bisque; margin-left: 30px; ">
        <div class="comment-box" v-for="comment in comments" :key="comment.id" style="margin-left: 50%; width: 50%;">
          <div>
            <h4>{{ comment.patient.user.name }}</h4>
            <div class="rating-stars">
              <div
                style="display: inline"
                v-for="(star, index) in getStars(comment.evaluation)"
                :key="index"
                v-html="star"
              ></div>
            </div>
            <p>
              {{ comment.content }}
            </p>
            <p>{{ getDateOnly(comment.created_at) }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
import axios from 'axios';
export default {
  name: 'AdminReviewView',
  components: { NavbarComponent },
  data() {
    return {
      comments: [],
    };
  },
  mounted() {
    const token = localStorage.getItem('token');
    axios
      .get('http://127.0.0.1:8000/api/comments', {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        this.comments = response.data.data;
        console.log(this.comments[0].evaluation);
      })
      .catch(() => {});
  },
  methods: {
    getStars(evaluation) {
      const stars = [];
      for (let i = 1; i < evaluation; i++) {
        stars.push(`&#9733;`);
      }
      return stars;
    },
    getDateOnly(dateTime) {
      return dateTime.substring(0, 10);
    },
  },
  computed: {},
};
</script>
<style scoped>
.Reviews-view {
  overflow: hidden;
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
  min-width: 1000px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.btn-primary {
  background-color: white;
  color: blue;
  border: 2px solid blue;
  border-radius: 10px;
  font-size: 40px;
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
  font-size: 2em;
}
</style>
