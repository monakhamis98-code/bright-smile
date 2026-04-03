<template>
  <div class="Admin-edit-department-view">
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

      <div class="edit-department-form">
        <h2 style="text-align: center">Edit Department</h2>
        <form @submit.prevent="editDepartment" class="department-form">
          <div class="form-group">
            <label for="departmentNumber">Department Number:</label>
            <input
              type="number"
              id="departmentNumber"
              v-model="department.departmentNumber"
              placeholder="Department Number.."
              required
            />

            <label for="departmentName">Department Name:</label>
            <input
              type="text"
              id="departmentName"
              v-model="department.departmentName"
              placeholder="Department Name.."
              required
            />
          </div>

          <div class="form-group">
            <label for="doctorName">Doctor Name:</label>
            <input
              type="text"
              id="doctorName"
              v-model="department.doctorName"
              placeholder="Doctor Name.."
              required
            />

            <label for="creationDate">Creation Date:</label>
            <input
              type="date"
              id="creationDate"
              v-model="department.creationDate"
              required
            />
          </div>

          <div class="form-group">
            <label for="workHours">Work Hours:</label>
            <input
              type="text"
              id="workHours"
              v-model="department.workHours"
              placeholder="WorkHours.."
              required
            />

            <label for="phoneNumber">Phone :</label>
            <input
              type="tel"
              id="phoneNumber"
              v-model="department.phoneNumber"
              placeholder="phone.."
              required
            />
          </div>

          <div class="form-group" style="justify-content: center">
            <label for="image" class="image-label" @click="triggerImageUpload">
              <div class="image-upload-preview" v-if="department.imageURL">
                <img
                  :src="department.imageURL"
                  alt="Department's Image"
                  class="uploaded-image"
                />
              </div>
              <span v-else>
                <i class="fas fa-upload" style="font-size: 3em"></i>
                <br /><br />Click to Add Image
                
              </span>
            </label>
            <!-- إخفاء حقل اختيار الملف -->
            <input
              type="file"
              id="image"
              ref="imageInput"
              @change="handleImageUpload"
              style="display: none"
            />
          </div>

          <div class="button-group">
            <button type="submit" class="update-button">update</button>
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
.Admin-edit-department-view {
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

.edit-department-form {
  width: 1000px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
  background-color: #f0e7ee;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.department-form .form-group {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 15px;
}

.department-form label {
  width: 45%;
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
  name: 'AdminEditDepartmentView',
  data() {
    return {
      operationSuccess: false,
      searchQuery: '', // تخزين الاستعلام عن البحث هنا
      department: {
        departmentNumber: '',
        departmentName: '',
        doctorName: '',
        creationDate: '',
        workHours: '',
        phoneNumber: '',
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
      window.history.back(); // يرجع إلى الصفحة السابقة في تاريخ التصفح
    },
    triggerImageUpload() {
      // نقوم بنقر مربع الصورة لتشغيل حقل اختيار الملف
      this.$refs.imageInput.click();
    },
    handleImageUpload(event) {
      //  معالجة تحميل الصورة هنا وتخزينها في الخادم 
      const file = event.target.files[0];
      this.department.image = file;

      // عرض الصورة المحملة مباشرة في الواجهة
      const reader = new FileReader();
      reader.onload = () => {
        this.department.imageURL = reader.result;
      };
      reader.readAsDataURL(file);
    },
    editDepartment() {
     
      console.log('Creating department:', this.department);
      // تعيين حالة العملية إلى نجاح
      this.operationSuccess = true;
      // بعد الإضافة بنجاح، يمكنك توجيه المستخدم إلى صفحة أخرى
    },
    cancelAction() {
      
      console.log('Canceled');
    },
  },
};
</script>
