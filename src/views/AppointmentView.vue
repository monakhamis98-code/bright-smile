<template>
  <div class="appointment-view" style="margin-top: -1.7%">
    <div class="appointment-form">
      <div v-if="showSuccessMessage" class="success-message">
        Appointment booked successfully.
      </div>
      <h2>Book an Appointment</h2>
      <form @submit.prevent="submitAppointment">
        <div class="form-group">
          <label for="name">Name:</label>
          <input
            type="text"
            id="name"
            v-model="appointment.name"
            placeholder="Name"
            required
          />
        </div>
        <div class="form-group">
          <label for="email">Email:</label>
          <input
            type="email"
            id="email"
            v-model="appointment.email"
            placeholder="Email"
            required
          />
        </div>
        <div class="form-group">
          <label for="phone">Phone Number:</label>
          <input
            type="tel"
            id="phone"
            v-model="appointment.phone"
            placeholder="Phone Number"
            required
          />
        </div>
        <div class="form-group">
          <label for="message">Message</label>
          <textarea
            class="form-control"
            id="message"
            rows="5"
            placeholder="Enter your message"
          ></textarea>
        </div>

        <div class="form-group">
          <button type="submit">Book Appointment</button>
        </div>
      </form>
    </div>
    <HeaderComponent />
  </div>
</template>

<style scoped>
.appointment-view {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 90vh;
  background-image: url('../assets/app3.jpg'); /* تحديد صورة الخلفية */
  background-size: 60% auto; /* حجم الصورة 50% من العرض والارتفاع تلقائي */
  background-repeat: no-repeat;
  background-position: left center; /* مكان الصورة في الجهة اليسرى والمنتصف */
}
.appointment-form {
  max-width: 400px;
  width: 80%;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #8ecefb;
  border-radius: 5px;
  background-color: #b7d8ee;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
  margin-left: 60%;
  margin-top: 3%;
}

.form-group {
  margin-bottom: 0px;
}

label {
  display: block;
  font-weight: bold;
  margin-bottom: 0px;
}

input[type='text'],
input[type='email'],
input[type='tel'] {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
  outline: none;
}

button {
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  background-color: #007bff;
  color: #fff;
  font-size: 18px;
  box-shadow: 20px 20px 20px rgba(1, 7, 11, 0.2);
  margin-top: 5%;
}

button:hover {
  background-color: #0056b3;
}

/* تغيير لون الحقول الفارغة عند التركيز */
input[type='text']:focus,
input[type='email']:focus,
input[type='tel']:focus,
select[type='doctor']:focus,
input[type='date']:focus,
input[type='time']:focus {
  border-color: #007bff;
}

/* إضافة بعض التباعد بين العناصر */
.form-group label,
.form-group select,
.form-group input {
  margin-bottom: 7px;
}

/* تخصيص العنوان (h2) */
h2 {
  text-align: center;
  color: #ffff;
  font-size: 24px;
  margin-bottom: 20px;
  font-family: 'Lobster', cursive;
}

/* تخصيص خلفية الزر عندما يتم النقر عليه */
button:active {
  background-color: #0056b3;
}

/* تنسيق الرسالة التأكيد بعد الحجز */
.confirmation-message {
  text-align: center;
  color: #007bff;
  font-size: 18px;
  margin-top: 10px;
}

/* تنسيق أي رسائل أخرى أو أخطاء إذا لزم الأمر */
.error-message {
  text-align: center;
  color: #ff0000;
  font-size: 18px;
  margin-top: 10px;
}

.success-message {
  background-color: #ffff;
  color: #d21010;
  padding: 10px;
  border-radius: 3px;
  text-align: center;
  margin-top: 10px;
  width: 100%;
  height: 50%;
  box-sizing: 50%;
}
</style>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
export default {
  name: 'appointment-view',
  components: {
    HeaderComponent,
  },
  data() {
    return {
      appointment: {
        name: '',
        email: '',
        phone: '',
        doctor: '',
        date: '',
        time: '',
      },
      isFormValid: false,
      showSuccessMessage: false,
    };
  },
  methods: {
    validateForm() {
      // تحقق من صحة جميع الحقول المطلوبة
      if (
        this.appointment.name &&
        this.appointment.email &&
        this.appointment.phone &&
        this.appointment.date &&
        this.appointment.time &&
        this.appointment.doctor
      ) {
        this.isFormValid = true;
      } else {
        this.isFormValid = false;
      }
    },
    submitAppointment() {
      // تحقق مرة أخرى من صحة النموذج قبل تقديم الحجز
      if (this.isFormValid) {
        // هنا يمكنك إرسال البيانات إلى الخادم أو تنفيذ الإجراءات اللازمة
        console.log('Appointment booked:', this.appointment);
        this.showSuccessMessage = true;
      }
    },
  },
};
</script>
