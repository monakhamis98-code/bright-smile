<template>
  <div class="Patient-account-view">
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
          <i class="fas fa-money-bill-wave"></i> Payment Options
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
            <input type="radio" v-model="paymentMethod" value="traditional" />
            <i class="far fa-credit-card"></i> Traditional Payment (At
            Reception)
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
            <input type="radio" v-model="paymentMethod" value="electronic" />
            <i class="fas fa-credit-card"></i> Electronic Payment
          </label>
        </div>

        <!-- واجهة الدفع الإلكتروني (ستظهر فقط إذا تم اختيار الدفع الإلكتروني) -->
        <div v-if="paymentMethod === 'electronic'">
          <h3 class="text-success" style="text-align: center">
            <i class="fas fa-credit-card"></i> Electronic Payment Details
          </h3>
          <form @submit.prevent="showPaymentConfirmation">
            <div class="mb-3">
              <label for="name" class="form-label">Name on Card:</label>
              <input
                type="text"
                id="name"
                v-model="name"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label for="cardNumber" class="form-label">Card Number:</label>
              <input
                type="text"
                id="cardNumber"
                v-model="cardNumber"
                class="form-control"
                required
              />
            </div>
            <div class="mb-3">
              <label for="expiryDate" class="form-label">Expiry Date:</label>
              <input
                type="text"
                id="expiryDate"
                v-model="expiryDate"
                class="form-control"
                required
              />
            </div>
            <div class="mb-4">
              <label for="cvv" class="form-label">CVV:</label>
              <input
                type="text"
                id="cvv"
                v-model="cvv"
                class="form-control"
                required
              />
            </div>
            <button type="submit" class="btn btn-primary">
              <i class="fas fa-check"></i> Submit Payment
            </button>
          </form>
        </div>

        <!-- واجهة تأكيد الدفع (ستظهر بعد النقر على Submit Payment) -->
        <div v-if="paymentConfirmed" class="confirmation-dialog">
          <div class="confirmation-content">
            <span class="close-icon" @click="closeConfirmation"
              ><i class="fas fa-times"></i
            ></span>
            <h3 class="text-success">
              <i class="fas fa-check-circle"></i> Payment Confirmed
            </h3>
            <p>
              Thank you for your payment. Your payment has been successfully
              processed.
            </p>
            <i
              class="fas fa-university fa-5x text-primary"
              style="font-size: 20em"
            ></i>
            <!-- أيقونة البنك -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.Patient-account-view {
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
.text-success {
  color: #28a745;
}
.confirmation-dialog {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}
.confirmation-content {
  background-color: white;
  padding: 20px;
  border-radius: 5px;
  text-align: center;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
  position: relative;
}
.close-icon {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
  color: #ccc;
}
</style>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
export default {
  components: { NavbarComponent },
  name: 'PatientAccountView',
  data() {
    return {
      searchQuery: '', 
      paymentMethod: '', 
      name: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      paymentConfirmed: false, 
    };
  },

  methods: {
    performSearch() {
      console.log('Performing search with query:', this.searchQuery);
    },
    goBack() {
      window.history.back(); 
    },
    showPaymentConfirmation() {
 
      this.paymentConfirmed = true;
    },
    closeConfirmation() {
      this.paymentConfirmed = false;
    },
  },
};
</script>
