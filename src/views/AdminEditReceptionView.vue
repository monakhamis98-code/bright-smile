<template>
  <div class="Admin-edit-reception-view">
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
              to="/admin-add-Reception"
              class="menu-item"
              style="font-size: 19px; text-decoration: none; color: black"
            >
              <i class="fas fa-user-plus" style="margin-right: 10px"></i>Add
              Reception
            </router-link>
          </li>
        </ul>
      </div>

      <div class="edit-reception-form">
        <h2 style="text-align: center; padding: 0px">Edit Reception</h2>
        <form @submit.prevent="editReception" class="reception-form">
          <div class="form-group">
            <label for="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              v-model="reception.firstName"
              placeholder="FirstName.."
              required
            />

            <label for="lastName">Last Name:</label>
            <input
              type="text"
              id="lastName"
              v-model="reception.lastName"
              placeholder="LastName.."
              required
            />
          </div>

          <div class="form-group">
            <label for="dateOfBirth">Date Of Birth:</label>
            <input
              type="date"
              id="dateOfBirth"
              v-model="reception.dateOfBirth"
              required
            />

            <label for="address">Address:</label>
            <input
              type="text"
              id="address"
              v-model="reception.address"
              placeholder="address.."
              required
            />
          </div>

          <div class="form-group">
            <label for="phoneNumber">Phone Number:</label>
            <input
              type="tel"
              id="phoneNumber"
              v-model="reception.phoneNumber"
              placeholder="phone.."
              required
            />

            <label for="gender">Gender:</label>
            <select id="gender" v-model="reception.gender" required>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div class="form-group">
            <label for="workDays">Work Days:</label>
            <input
              type="text"
              id="workDays"
              v-model="reception.workDays"
              placeholder="WorkDays.."
              required
            />

            <label for="workHours">Work Hours:</label>
            <input
              type="text"
              id="workHours"
              v-model="reception.workHours"
              placeholder="WorkHours.."
              required
            />
          </div>

          <div class="form-group">
            <label for="dateOfEmployment">Date Of Employment:</label>
            <input
              type="date"
              id="dateOfEmployment"
              v-model="reception.dateOfEmployment"
              required
            />

            <label for="specialization">University Degree:</label>
            <input
              type="text"
              id="specialization"
              v-model="reception.specialization"
              placeholder="Type UniversityDegree.."
              required
            />
          </div>

          <div class="form-group" style="justify-content: center">
            <label for="image" class="image-label" @click="triggerImageUpload">
              <div class="image-upload-preview" v-if="reception.imageURL">
                <img
                  :src="reception.imageURL"
                  alt="Reception's Image"
                  class="uploaded-image"
                />
              </div>
              <span v-else>
                <i class="fas fa-upload" style="font-size: 3em"></i>
                <br /><br />Click to Add Image
               
              </span>
            </label>
            
            <input
              type="file"
              id="image"
              ref="imageInput"
              @change="handleImageUpload"
              style="display: none"
            />
          </div>

          <div class="button-group">
            <button type="submit" class="update-button" @click="editReception">
              Update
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
.Admin-edit-reception-view {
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

.edit-reception-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f0e7ee;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.reception-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 15px;
}

.reception-form label {
  width: 45%;
  text-align: left;
  margin-right: 10px;
  font-weight: bold;
  color: #595656;
  font-size: 20px;
  padding: 10px;
}

.reception-form .image-label {
  width: 50%;
  text-align: center;
  cursor: pointer;
  position: relative;
  background-color: #fff;
  color: #ccc;
  padding: 20px;
  border: 3px solid #0b8598;
  border-radius: 5px;
}

.reception-form .image-label img {
  max-width: 500%;
  max-height: 150px;
  object-fit: cover;
  border: 1px solid #ccc;
  border-radius: 3px;
  cursor: pointer;
}

.reception-form input[type='text'],
.reception-form input[type='date'],
.reception-form input[type='tel'],
.reception-form select,
.reception-form input[type='file'] {
  width: 50%;
  padding: 8px;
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

.update-button,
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

.update-button {
  background-color: blue; 
  color: white; 
}

.cancel-button {
  background-color: gray; 
  color: black; 
}

.update-button:hover,
.cancel-button:hover {
  border: 5px solid rgb(221, 221, 232);
}
</style>

<script>
export default {
  name: 'AdminEditReceptionView',
  data() {
    return {
      searchQuery: '', 
      reception: {
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        address: '',
        phoneNumber: '',
        gender: 'Male',
        workDays: '',
        workHours: '',
        dateOfEmployment: '',
        specialization: '',
        image: null,
        imageURL: '',
      },
    };
  },

  methods: {
    performSearch() {
      console.log('Performing search with query:', this.searchQuery);
    },
    goBack() {
      window.history.back(); 
    },
    triggerImageUpload() {
     
      this.$refs.imageInput.click();
    },
    handleImageUpload(event) {
      
      const file = event.target.files[0];
      this.reception.image = file;

     
      const reader = new FileReader();
      reader.onload = () => {
        this.reception.imageURL = reader.result;
      };
      reader.readAsDataURL(file);
    },
    editReception() {
     
      console.log('Creating reception:', this.reception);
    },
    cancelAction() {
     
      console.log('Canceled');
    },
  },
};
</script>
