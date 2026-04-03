<template>
  <div class="Reception-invoice-view">
    <nav class="navbar navbar-light bg-light" style="height: 11%">
      <div class="container-fluid">
        <router-link to="/" class="navbar-brand me-2">
          <h6>
            <i class="fas fa-tooth"></i>
            BrightSmile
          </h6>
        </router-link>
        <div class="d-flex">
          <input
            class="form-control me-2"
            type="search"
            v-model="searchTerm"
            @input="search"
            @ended="isSearching = false"
            placeholder="Search"
            aria-label="Search"
          />
        </div>
        <button
          class="btn btn-outline-danger ml-auto"
          @click="logout"
          :disabled="isLoading"
        >
          <span v-if="!isLoading">Logout</span>
          <div v-else class="loading-spinner"></div>
        </button>
      </div>
    </nav>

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
      <div v-if="isEditing" class="edit-department-form">
        <h2 style="text-align: center">Edit Invoice</h2>
        <form @submit.prevent="editInvoice" class="department-form">
          <div class="form-group">
            <label for="totalAmount">Total Amount:</label>
            <input
              type="number"
              id="totalAmount"
              v-model="invoice.total_amount"
              placeholder="Total Amount..."
              required
            />

            <label for="paid_amount">Paid Amount:</label>
            <input
              type="number"
              id="paid_amount"
              v-model="invoice.paid_amount"
              placeholder="Paid Amount.."
              required
            />
          </div>

          <div class="form-group">
            <label for="remaining_amount">Remaining Amount:</label>
            <input
              type="number"
              id="remaining_amount"
              v-model="invoice.remaining_amount"
              placeholder="Remaining Amount.."
              required
            />
            <label for="payment_date">Payment Date:</label>
            <vue-flatpickr
              id="payment_date"
              class="form-control"
              placeholder="Payment Date"
              v-model="invoice.payment_date"
              :config="datePickerConfig"
            ></vue-flatpickr>
          </div>

          <div class="button-group">
            <button type="submit" class="update-button">update</button>
            <button
              type="button"
              class="cancel-button"
              @click="this.isEditing = false"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      <div v-if="!isEditing">
        <h2 style="text-align: center">Invoices</h2>
        <table class="table table-bordered gray-background">
          <thead>
            <tr>
              <th>Patient Name</th>
              <th>Patient Phone</th>
              <th>Total Amount</th>
              <th>Payment Method</th>
              <th>Payment Date</th>
              <th>Paid Amount</th>
              <th>Remaining Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody v-if="!isSearching">
            <tr v-for="(invoice, index) in invoices" :key="invoice.id">
              <td>
                {{ invoice.patient.user.first_name }}
                {{ invoice.patient.user.last_name }}
              </td>
              <td>
                {{ invoice.patient.user.phone }}
              </td>
              <td>
                {{ invoice.total_amount }}
              </td>
              <td>
                {{ invoice.payment_method }}
              </td>
              <td>
                {{ invoice.payment_date }}
              </td>
              <td>
                {{ invoice.paid_amount }}
              </td>
              <td>
                {{ invoice.remaining_amount }}
              </td>
              <td>
                <button
                  @click="toggleEdit(index, invoice.id)"
                  class="btn btn-primary"
                >
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
          <tbody v-if="isSearching">
            <tr v-for="(invoice, index) in searchResults" :key="invoice.id">
              <td>
                {{ invoice.patient.user.first_name }}
                {{ invoice.patient.user.last_name }}
              </td>
              <td>
                {{ invoice.patient.user.phone }}
              </td>
              <td>
                {{ invoice.total_amount }}
              </td>
              <td>
                {{ invoice.payment_method }}
              </td>
              <td>
                {{ invoice.payment_date }}
              </td>
              <td>
                {{ invoice.paid_amount }}
              </td>
              <td>
                {{ invoice.remaining_amount }}
              </td>
              <td>
                <button
                  @click="toggleEdit(index, invoice.id)"
                  class="btn btn-primary"
                >
                  Edit
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import VueFlatpickr from 'vue-flatpickr-component';
import 'flatpickr/dist/flatpickr.css';
export default {
  components: { VueFlatpickr },
  name: 'ReceptionInvoiceView',
  data() {
    return {
      isEditing: false,
      editedInvoiceIndex: null,
      editedInvoiceId: null,
      invoices: [],
      invoice: {
        payment_date: '',
        total_amount: '',
        paid_amount: '',
        remaining_amount: '',
      },
      showError: false,
      datePickerConfig: {
        dateFormat: 'Y-m-d',
      },
      searchTerm: '',
      searchResults: [],
      isSearching: false,
    };
  },
  mounted() {
    const token = localStorage.getItem('token');
    axios
      .get('http://127.0.0.1:8000/api/invoices', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        this.invoices = response.data.data;
      })
      .catch(() => {
        alert('Something wrong happened');
      });
  },
  methods: {
    logout() {
      this.isLoading = true;
      const token = localStorage.getItem('token');
      axios
        .get('http://127.0.0.1:8000/api/auth/logout', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          if (response.status === 204) {
            localStorage.clear();
            this.$router.push('/login');
          }
        })
        .catch(() => {
          this.$router.push('/login');
        })
        .finally(() => {
          this.isLoading = false;
        });
    },
    search() {
      const token = localStorage.getItem('token');
      axios
        .get(`http://127.0.0.1:8000/api/invoices/search?q=${this.searchTerm}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          this.searchResults = response.data;
          this.isSearching = true;
        })
        .catch(() => {});
    },
    toggleEdit(index, id) {
      this.editedInvoiceIndex = index;
      const selectedInvoice = this.invoices[index];
      this.invoice = {
        payment_date: selectedInvoice.payment_method,
        total_amount: selectedInvoice.total_amount,
        paid_amount: selectedInvoice.paid_amount,
        remaining_amount: selectedInvoice.remaining_amount,
      };
      this.editedInvoiceId = id;
      this.isEditing = true;
    },
    editInvoice() {
      const token = localStorage.getItem('token');

      axios
        .put(
          `http://127.0.0.1:8000/api/invoices/${this.editedInvoiceId}`,
          this.invoice,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'application/json',
            },
          }
        )
        .then((response) => {
          const updatedInvoice = response.data.data;
          this.invoices[this.editedInvoiceIndex] = updatedInvoice;
        })
        .catch((e) => {
          console.log(e);
          alert('Something wrong happend');
        })
        .finally(() => {
          this.invoice = {
            payment_date: '',
            total_amount: '',
            paid_amount: '',
            remaining_amount: '',
          };
          this.isEditing = false;
        });
    },
  },
};
</script>

<style scoped>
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
.Reception-invoice-view {
  background-color: white;
  display: flex;
  flex-direction: column;
  height: 92.5vh;
  margin-top: -1.7%;
}

.container {
  flex-grow: 1;
  display: flex;
  margin-right: 10%;
}

.sidebar {
  background-color: rgb(164, 243, 255); 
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

.gray-background {
  margin-left: 2%;
  width: 120%;
  border: 3px solid rgb(3, 247, 255);
}
</style>
