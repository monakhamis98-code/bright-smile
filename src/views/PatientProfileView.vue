<template>
  <div class="Patient-profile-view">
    <navbar-component />
    <div v-if="showAlert" class="alert alert-sm">
      {{ alertMessage }}
    </div>
    <div class="container">
      <sidebar-component :items="sidebarItems" :title="sidebarTitle" />
      <div class="profile-container">
        <div class="profile-image">
          <img
            src="../assets/default-profile-pic.png"
            alt="Electronic payment"
            style="
              width: 170px;
              height: 170px;
              border-radius: 50%;
              margin: 0 auto;
              display: block;
              border: 1px solid #0b8598;
            "
          />
        </div>
        <div class="profile-info">
          <h1>{{ editingProfile ? 'Edit Profile' : 'Patient Profile' }}</h1>
          <p v-if="!editingProfile">
            <i class="fas fa-user"></i> Name: {{ profile.first_name }}
            {{ profile.last_name }}
          </p>
          <p v-if="!editingProfile">
            <i class="fas fa-envelope"></i> Email: {{ profile.email }}
          </p>
          <p v-if="!editingProfile">
            <i class="fas fa-calendar-alt"></i> Date Of Birth:
            {{ profile.date_of_birth }}
          </p>
          <p v-if="!editingProfile">
            <i class="fas fa-map-marker"></i> Address: {{ profile.address }}
          </p>
          <p v-if="!editingProfile">
            <i class="fas fa-phone"></i> Phone: {{ profile.phone }}
          </p>
          <p v-if="!editingProfile">
            <i class="fas fa-transgender"></i> Gender: {{ profile.gender }}
          </p>
        </div>
        <div class="button-container">
          <button
            v-if="!editingProfile"
            class="edit-button"
            @click="toggleEditProfile"
          >
            Edit Profile
          </button>
          <div v-if="editingProfile" class="edit-profile-form">
            <form @submit.prevent="saveEditedProfile">
              <div class="mb-3">
                <label for="phoneEdit" class="form-label">Phone Number</label>
                <input
                  type="tel"
                  class="form-control"
                  id="phoneEdit"
                  v-model="editedProfile.phone"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="emailEdit" class="form-label">Email</label>
                <input
                  type="email"
                  class="form-control"
                  id="emailEdit"
                  v-model="editedProfile.email"
                  required
                />
              </div>
              <div class="mb-3">
                <label for="addressEdit" class="form-label">Address</label>
                <input
                  type="text"
                  class="form-control"
                  id="addressEdit"
                  v-model="editedProfile.address"
                  required
                />
              </div>
              <!-- اضافة المزيد من الحقول هنا -->
              <div class="text-center">
                <button type="submit" class="btn btn-primary">Save</button>
                <button class="btn btn-secondary" @click="cancelEdit">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
import SidebarComponent from '@/components/SidebarComponent.vue';
import { reactive } from 'vue';
import axios from 'axios';
export default {
  components: { NavbarComponent, SidebarComponent },
  name: 'PatientProfileView',
  data() {
    const sidebarItems = [
      { id: 1, to: '/patient-home', icon: 'fas fa-home', name: 'Home' },
      { id: 2, to: '/patient-profile', icon: 'fas fa-user', name: 'Profile' },
    ];
    const sidebarTitle = 'Patient';
    const profile = reactive({});
    return {
      sidebarItems,
      sidebarTitle,
      editingProfile: false,
      showAlert: false,
      alertMessage: '',
      editedProfile: {
        phone: '',
        email: '',
        address: '',
      },
      profile,
    };
  },
  mounted() {
    const user = localStorage.getItem('user');
    this.profile = JSON.parse(user);
  },
  methods: {
    toggleEditProfile() {
      this.editingProfile = !this.editingProfile;

      if (this.editingProfile) {
        this.editedProfile = {
          phone: this.profile.phone,
          email: this.profile.email,
          address: this.profile.address,
        };
      }
    },
    saveEditedProfile() {
      this.profile.phone = this.editedProfile.phone;
      this.profile.email = this.editedProfile.email;
      this.profile.address = this.editedProfile.address;

      const token = localStorage.getItem('token');
      axios
        .put('http://127.0.0.1:8000/api/users', this.editedProfile, {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        })
        .then((response) => {
          localStorage.setItem('user', JSON.stringify(this.profile));
          this.alertMessage = response.data.message;
          this.showAlert = true;

          setTimeout(() => {
            this.showAlert = false;
          }, 5000);
        });
      this.toggleEditProfile();
    },
    cancelEdit() {
      this.editedProfile.phoneNumber = this.profile.phoneNumber;
      this.editedProfile.email = this.profile.email;
      this.editedProfile.address = this.profile.address;

      this.toggleEditProfile();
    },
  },
};
</script>

<style scoped>
.alert-sm {
  position: absolute;
  top: 2%;
  left: 75%;
  width: inherit;
  padding: 10px;
  z-index: 999;
  background-color: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
  border-radius: 50px;
}

.Patient-profile-view {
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

.profile-container {
  max-width: 600px;
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.2);
}

.profile-image {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  margin: 0 auto;
  display: block;
  background-color: #ccc;
  text-align: center;
  line-height: 150px;
  font-size: 24px;
  margin-top: 10px;
}

.profile-info {
  text-align: center;
  margin-top: 20px;
}

h1 {
  font-size: 30px;
  margin-bottom: 10px;
}

p {
  font-size: 20px;
}

.button-container {
  text-align: center;
  margin-top: 20px;
}

.edit-button {
  background-color: #007bff;
  color: #fff;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.edit-button:hover {
  background-color: #0056b3;
}
</style>
