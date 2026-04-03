<template>
  <div class="Admin-home-view">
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

      <div class="d-grid gap-2 col-6 mx-auto text-center">
        <router-link to="/admin-doctor" class="btn btn-primary btn-lg">
          <i class="fas fa-user-md fa-lg icon-before-text"></i> Doctors
        </router-link>
        <router-link to="/admin-department" class="btn btn-primary btn-lg">
          <i class="fas fa-hospital fa-lg icon-before-text"></i> Departments
        </router-link>
        <router-link to="/admin-reception" class="btn btn-primary btn-lg">
          <i class="fas fa-user fa-lg icon-before-text"></i> Reception
        </router-link>
        <router-link to="/admin-reviews" class="btn btn-primary btn-lg">
          <i class="fas fa-comments fa-lg icon-before-text"></i> Comments
        </router-link>
      </div>
    </div>
  </div>
</template>
<script>
import NavbarComponent from '@/components/NavbarComponent.vue';

export default {
  name: 'AdminHomeView',
  data() {
    return {
      searchQuery: '', 
    };
  },
  methods: {
    performSearch() {
      console.log('Performing search with query:', this.searchQuery);
    },
    goBack() {
      window.history.back(); 
    },
  },
  components: { NavbarComponent },
};
</script>
<style scoped>
.Admin-home-view {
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
