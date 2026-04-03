<template>
  <div class="Reception-make-view">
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
          <li style="margin-bottom: 20px; padding-bottom: 50px">
            <router-link
              to="/reception-profile"
              class="menu-item"
              style="font-size: 25px; text-decoration: none; color: black"
            >
              <i class="fas fa-user" style="margin-right: 10px"></i>Profile
            </router-link>
          </li>
        </ul>
      </div>

      <div
        style="
          background-color: #ffff;
          justify-content: center;
          margin-left: 10%;
          width: 80%;
          padding: 20px;
          box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
        "
      >
        <h2 class="text-primary" style="text-align: center; padding: 10px">
          <i class="far fa-calendar-alt"></i> Make Appointment
        </h2>
        <div class="mb-3">
          <label
            style="
              font-size: 150%;
              background-color: antiquewhite;
              padding: 5px;
              border-radius: 3px;
            "
          >
            <input type="radio" v-model="makeAppointment" value="register" />
            <i class="fas fa-check-circle"></i> The patient already has a
            register
          </label>
        </div>
        <div class="mb-4">
          <label
            style="
              font-size: 150%;
              background-color: antiquewhite;
              padding: 5px;
              border-radius: 3px;
            "
          >
            <input type="radio" v-model="makeAppointment" value="notregister" />
            <i class="fas fa-exclamation-circle"></i> The patient does not
            already have a register
          </label>
        </div>
        <div v-if="makeAppointment === 'notregister'">
          <form @submit.prevent="showReciptionNewPaitent">
            <div class="form-group">
              <input
                v-model="data.patient_first_name"
                name="firstname"
                class="form-control"
                placeholder="First Name"
                required
              />

              <input
                v-model="data.patient_last_name"
                name="lastname"
                class="form-control"
                placeholder="Last Name"
                required
              />
            </div>

            <div class="form-group">
              <input
                v-model="data.patient_email"
                name="email"
                class="form-control"
                placeholder="Email"
                type="email"
                required
              />

              <input
                v-model="data.patient_password"
                name="password"
                type="password"
                class="form-control"
                id="inputPassword4"
                placeholder="Password"
                minlength="8"
                required
              />
            </div>
            <div class="form-group">
              <input
                class="form-control"
                name="dateOfBirth"
                v-model="data.patient_date_of_birth"
                placeholder="Date Of Birth"
                required
              />
            </div>
            <div class="form-group">
              <input
                class="form-control"
                name="address"
                v-model="data.patient_address"
                placeholder="address"
                required
              />
            </div>
            <div class="form-group">
              <input
                class="form-control"
                name="phone"
                v-model="data.patient_phone"
                placeholder="Phone"
                required
              />
            </div>
            <div
              class="form-group"
              style="color: rgb(135, 130, 130); padding: 6px"
            >
              <label for="inputgender">Gender:</label>
              <input
                type="radio"
                id="male"
                name="gender"
                value="Male"
                required
                style="margin-left: 30px"
                v-model="data.patient_gender"
              />
              <label for="male">Male</label>
              <input
                type="radio"
                id="Female"
                name="gender"
                value="female"
                required
                style="margin-left: 50px"
                v-model="data.patient_gender"
              />
              <label for="female">Female</label>
            </div>

            <div
              class="form-group"
              style="color: rgb(135, 130, 130); padding: 6px"
            >
              <label for="inputmaritalStatus">Marital Status:</label>
              <input
                type="radio"
                id="single"
                name="maritalStatus"
                value="Single"
                required
                v-model="data.patient_martial_status"
                style="margin-left: 30px"
              />
              <label for="single">Single</label>
              <input
                type="radio"
                id="married"
                name="maritalStatus"
                value="Married"
                v-model="data.patient_martial_status"
                required
                style="margin-left: 50px"
              />
              <label for="married">Married</label>
            </div>

            <div
              class="form-group"
              style="color: rgb(135, 130, 130); padding: 6px"
            >
              <label for="healthConditions">Health Status:</label>
              <input
                type="radio"
                id="heart"
                name="healthStatus"
                value="heart"
                style="margin-left: 30px"
                v-model="data.patient_health_status"
              />
              <label for="heart">Heart</label>
              <input
                type="radio"
                id="diabetes"
                name="healthStatus"
                value="diabetes"
                style="margin-left: 30px"
                v-model="data.patient_health_status"
              />
              <label for="diabetes">Diabetes</label>
              <input
                type="radio"
                id="hepatositis"
                name="healthStatus"
                value="hepatositis"
                style="margin-left: 30px"
                v-model="data.patient_health_status"
              />
              <label for="hepatositis">Hepatositis</label>
              <input
                type="radio"
                id="mouthCancer"
                name="healthStatus"
                value="mouthCancer"
                style="margin-left: 30px"
                v-model="data.patient_health_status"
              />
              <label for="mouthCancer">Mouth Cancer</label>
              <input
                type="radio"
                id="none"
                name="healthStatus"
                value="null"
                placeholder="Null"
                style="margin-left: 30px"
                v-model="data.patient_health_status"
              />
              <label for="null">Null</label>
            </div>
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-check"></i> OK
            </button>
          </form>
        </div>
        <div v-if="makeAppointment === 'register'">
          <form @submit.prevent="showMakeAppointment">
            <div class="form-group">
              <input
                v-model="email"
                name="email"
                class="form-control"
                placeholder="Email"
                type="email"
                required
              />
            </div>
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-check"></i> OK
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
export default {
  components: { NavbarComponent },
  name: 'ReceptionMakeAppView',
  data() {
    return {
      makeAppointment: '',
      email: '',
      data: {
        patient_first_name: '',
        patient_last_name: '',
        patient_email: '',
        patient_password: '',
        patient_date_of_birth: '',
        patient_address: '',
        patient_phone: '',
        patient_gender: '',
        patient_martial_status: '',
        patient_health_status: '',
      },
    };
  },

  methods: {
    showMakeAppointment() {
      this.$store.commit('setPatientEmail', this.email);
      this.$router.push('/reception-ok');
    },
    showReciptionNewPaitent() {
      this.$store.commit('setAppointmentByReceptionData', this.data);
      console.log('laakakaka', this.data);
      this.$router.push('/reception-new-patient');
    },
  },
};
</script>

<style scoped>
.Reception-make-view {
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
.text-primary {
  color: #007bff;
}
.form-group {
  display: flex;
  padding: 7px;
}
</style>
