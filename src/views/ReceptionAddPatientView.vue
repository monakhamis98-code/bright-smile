<template>
  <div class="Reception-add-patient-view">
    <navbar-component />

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
          <li style="margin-bottom: 10px; padding-top: 0px">
            <router-link
              to="/reception-profile"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-user" style="margin-right: 10px"></i>Profile
            </router-link>
          </li>
          <li style="margin-bottom: 10px; padding-top: 0px">
            <router-link
              to="/reception-add-patient"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-user-plus" style="margin-right: 10px"></i>Add
              Patient
            </router-link>
          </li>
        </ul>
      </div>

      <div class="add-patient-form">
        <h2 style="text-align: center">Add Patient</h2>
        <form @submit.prevent="addPatient" class="patient-form">
          <div class="form-group">
            <input
              v-model="firstname"
              name="firstname"
              class="form-control"
              placeholder="First Name"
              required
            />

            <input
              v-model="lastname"
              name="lastname"
              class="form-control"
              placeholder="Last Name"
              required
            />
          </div>
          <div class="form-group">
            <input
              v-model="email"
              name="email"
              class="form-control"
              placeholder="Email"
              required
            />

            <input
              v-model="password"
              name="password"
              type="password"
              class="form-control"
              id="inputPassword4"
              placeholder="Password"
              required
            />
          </div>
          <div class="form-group">
            <input
              class="form-control"
              name="dateOfBirth"
              v-model="date_of_birth"
              placeholder="Date Of Birth"
              required
            />
          </div>
          <div class="form-group">
            <input
              class="form-control"
              name="address"
              v-model="address"
              placeholder="address"
              required
            />
          </div>
          <div class="form-group">
            <input
              class="form-control"
              name="phone"
              v-model="phone"
              placeholder="Phone"
              required
            />
          </div>
          <div class="form-group">
            <label for="inputgender">Gender:</label>
            <input type="radio" id="male" name="gender" value="male" required />
            <label for="male">Male</label>
            <input
              type="radio"
              id="female"
              name="gender"
              value="female"
              required
            />
            <label for="female">Female</label>
          </div>
          <div class="form-group">
            <label for="inputmaritalStatus">Marital Status:</label>
            <input
              type="radio"
              id="single"
              name="maritalStatus"
              value="single"
              required
            />
            <label for="single">Single</label>
            <input
              type="radio"
              id="married"
              name="maritalStatus"
              value="married"
              required
            />
            <label for="married">Married</label>
          </div>
          <div class="form-group">
            <label for="healthConditions">Health Status:</label>
            <input
              type="checkbox"
              id="heart"
              name="healthStatus"
              value="heart"
            />
            <label for="heart">Heart</label>
            <input
              type="checkbox"
              id="diabetes"
              name="healthStatus"
              value="diabetes"
            />
            <label for="diabetes">Diabetes</label>
            <input
              type="checkbox"
              id="hepatositis"
              name="healthStatus"
              value="hepatositis"
            />
            <label for="hepatositis">Hepatositis</label>
            <input
              type="checkbox"
              id="mouthCancer"
              name="healthStatus"
              value="mouthCancer"
            />
            <label for="mouthCancer">Mouth Cancer</label>
            <input
              type="checkbox"
              id="none"
              name="healthStatus"
              value="null"
              placeholder="Null"
            />
            <label for="null">Null</label>
          </div>

          <div class="button-group">
            <button type="submit" class="create-button" @click="addPatient">
              Create
            </button>
            <button type="button" class="cancel-button" @click="cancelAction">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.Reception-add-patient-view {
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

.add-patient-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  padding-left: 50px;
  padding-right: 50px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #71eeee;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.patient-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 15px;
}

.patient-form label {
  width: 45%;
  text-align: left;
  margin-right: 10px;
  font-weight: bold;
  color: #595656;
  font-size: 20px;
  padding: 10px;
}

.patient-form input[type='text'],
.patient-form input[type='date'],
.patient-form input[type='tel'],
.patient-form select,
.patient-form input[type='file'] {
  width: 50%;
  padding: 20px;
  font-size: 19px;
  border: 3px solid #0b8598;
  border-radius: 4px;
}

.button-group {
  display: flex;
  justify-content: space-between;
  width: 50%;
  margin: 0 auto;
}

.create-button,
.cancel-button {
  width: 230px;
  height: 50px;
  font-size: 16px;
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 18px;
  border-radius: 3px;
  cursor: pointer;
}

.create-button {
  background-color: blue; 
  color: white; 
}

.cancel-button {
  background-color: gray; 
  color: black; 
}

.create-button:hover,
.cancel-button:hover {
  border: 5px solid rgb(221, 221, 232);
}
</style>

<script>
import router from '@/router';
import NavbarComponent from '@/components/NavbarComponent.vue';
export default {
  components: { NavbarComponent },
  name: 'ReceptionAddPatientView',
  data() {
    return {
      searchQuery: '', 
      firstname: '',
      lastname: '',
      email: '',
      password: '',
      conpassword: '',
      date_of_birth: '',
      address: '',
      phone: '',
      gender: '',
      maritalStatus: '',
      healthStatus: [],
    };
  },

  methods: {
    performSearch() {
      console.log('Performing search with query:', this.searchQuery);
    },
    goBack() {
      window.history.back(); 
    },
    addPatient() {
     
      console.log('Creating patient:', this.patient);
      this.operationSuccess = true;
      
      router.push({ name: 'ReceptionPatientView' });
    },
    cancelAction() {
     
      console.log('Canceled');
    },
  },
};
</script>
