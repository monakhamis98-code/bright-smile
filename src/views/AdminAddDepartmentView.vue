<template>
  <div class="Admin-add-department-view">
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
              to="/admin-add-department"
              class="menu-item"
              style="font-size: 19px; text-decoration: none; color: black"
            >
              <i class="fas fa-user-plus" style="margin-right: 10px"></i>Add
              Department
            </router-link>
          </li>
        </ul>
      </div>

      <div class="add-department-form">
        <h2 style="text-align: center">Add Department</h2>
        <form @submit.prevent="addDepartment" class="department-form">
          <div class="form-group">
            <label for="number">Department Number:</label>
            <input
              type="number"
              id="number"
              v-model="department.number"
              placeholder="Department Number.."
              required
            />
         
            <label for="name">Department Name:</label>
            <input
              type="text"
              id="name"
              v-model="department.name"
              placeholder="Department Name.."
              required
            />
          </div>

          <div class="form-group" style="justify-content: center">
            <label for="phone">Phone :</label>
            <input 
              type="tel"
              id="phone"
              v-model="department.phone"
              placeholder="phone.."
              required
            />
          </div>
          <div class="form-group" style="justify-content: center">
            <label for="image" class="image-label">
              <div class="image-upload-preview" v-if="selectedImage">
                <img
                  :src="selectedImage"
                  alt="Doctor's image"
                  class="uploaded-image"
                />
              </div>
              <span v-else>
                <i class="fas fa-upload" style="font-size: 3em"></i>
                <br /><br />Click to Add Image
              </span>
            </label>
            <input
              id="image"
              type="file"
              ref="imageInput"
              accept="image/*"
              style="display: none"
              @change="handleImageChange"
            />
          </div>
          <div class="button-group">
            <button type="submit" class="create-button">Create</button>
            <button
              type="button"
              class="cancel-button"
              @click="navigateToDepartments">
              Cancel
            </button>
          </div>
        </form>
        <div v-if="operationSuccess" class="success-message">
          Operation Success
        </div>
        <button
          v-if="operationSuccess"
          @click="navigateToDepartments"
          class="btn btn-primary"
        >
          Back to departments page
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
  name: 'AdminAddDepartmentView',
  data() {
    return {
      operationSuccess: false,

      department: {
        number: '',
        name: '',
        phone: '',
      },
      selectedImage: null,
      showError: false,
    };
  },

  methods: {
    handleImageChange(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedImage = URL.createObjectURL(file);
      } else {
        this.selectedImage = null;
      }
    },
    validateImage() {
      this.showError = !this.selectedImage;
    },
    addDepartment() {
      this.validateImage();
      if (!this.showError) {
        const token = localStorage.getItem('token');
        const formData = new FormData();
        formData.append('image', this.$refs.imageInput.files[0]);
        formData.append('data', JSON.stringify(this.department));
        axios
          .post('http://127.0.0.1:8000/api/departments', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
              Authorization: `Bearer ${token}`,
            },
          })
          .then((response) => {
            if (response.status === 201) {
              this.operationSuccess = true;
            }
          })
          .catch((e) => {
            console.log(e);
            alert('Something wrong happend');
          })
          .finally(() => {
            this.department = {
              number: '',
              name: '',
              phone: '',
            };
          });
      }
    },
    navigateToDepartments() {
      this.$router.push('/admin-department');
    },
  },
};
</script>

<style scoped>
.Admin-add-department-view {
  background-color: rgb(164, 243, 255);
  display: flex;
  flex-direction: column;
  height: 96vh;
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

.add-department-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: rgb(241, 227, 208);
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.department-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 15px;
}

.department-form label {
  
  text-align: left;
  margin-right: 10px;
  font-weight: bold;
  color: #595656;
  font-size: 20px;
  padding: 10px;
}

.department-form .image-label {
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

.department-form .image-label img {
  max-width: 500%;
  max-height: 150px;
  object-fit: cover;
  border: 1px solid #ccc;
  border-radius: 3px;
  cursor: pointer;
}

.department-form input[type='text'],
.department-form input[type='date'],
.department-form input[type='tel'],
.department-form input[type='number'],
.department-form input[type='file'] {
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

.create-button,
.cancel-button {
  width: 230px; /* عرض الأزرار */
  height: 50px; /* ارتفاع الأزرار */
  font-size: 16px; /* حجم النص داخل الأزرار */
  color: #fff;
  border: none;
  padding: 10px 20px;
  font-size: 18px;
  border-radius: 3px;
  cursor: pointer;
}

.create-button {
  background-color: blue; /* لون خلفية الزر الأزرق */
  color: white; /* لون النص أبيض */
}

.cancel-button {
  background-color: gray; /* لون خلفية الزر الرمادي */
  color: black; /* لون النص أسود */
}

.create-button:hover,
.cancel-button:hover {
  border: 5px solid rgb(221, 221, 232);
}
</style>
