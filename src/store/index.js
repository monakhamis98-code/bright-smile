import { createStore } from 'vuex';
export default createStore({
  modules: {},
  state: {
    appointmentByReceptionData: {
      doctor_id: '',
      department_id: '',
      appointment_date: '',
      appointment_time: '',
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
    patientEmail: '',
  },
  getters: {},
  mutations: {
    setPatientEmail(state, email) {
      state.patientEmail = email;
      console.log(state.patientEmail);
    },
    setAppointmentByReceptionData(state, data) {
      state.appointmentByReceptionData = data;
    },
  },
  actions: {},
});
