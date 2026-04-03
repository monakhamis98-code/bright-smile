import { createRouter, createWebHistory } from 'vue-router';
import HomeViewVue from '@/views/HomeView.vue';
import ServicesViewVue from '@/views/ServicesView.vue';
import DepartmentsViewVue from '@/views/DepartmentsView.vue';
import TeamViewVue from '@/views/TeamView.vue';
import BeforeAfterViewVue from '@/views/BeforeAfterView.vue';
import ReviewsViewVue from '@/views/ReviewsView.vue';
import ContactUsViewVue from '@/views/ContactUsView.vue';
import LoginViewVue from '@/views/LoginView.vue';
import RegisterViewVue from '@/views/RegisterView.vue';
import AppointmentViewVue from '@/views/AppointmentView.vue';
// import PatientDashViewVue from '@/views/PatientDashView.vue';
import PatientHomeViewVue from '@/views/PatientHomeView.vue';
import PatientProfileViewVue from '@/views/PatientProfileView.vue';
import PatientAppViewVue from '@/views/PatientAppView.vue';
import PatientMakeAppViewVue from '@/views/PatientMakeAppView.vue';
import PatientEvaluationViewVue from '@/views/PatientEvaluationView.vue';
// import PatientTreatmentViewVue from "@/views/PatientTreatmentView.vue";
import PatientAccountViewVue from '@/views/PatientAccountView.vue';
// import DoctorDashViewVue from '@/views/DoctorDashView.vue';
// import AdminDashViewVue from '@/views/AdminDashView.vue';
import ReceptionDashViewVue from '@/views/ReceptionDashView.vue';
import AdminDashboardViewVue from '@/views/AdminDashboardView.vue';
import AdminHomeViewVue from '@/views/AdminHomeView.vue';
import AdminDoctorViewVue from '@/views/AdminDoctorView.vue';
import AdminAddDoctorViewVue from '@/views/AdminAddDoctorView.vue';
import AdminReceptionViewVue from '@/views/AdminReceptionView.vue';
import AdminAddReceptionViewVue from '@/views/AdminAddReceptionView.vue';
import AdminDepartmentViewVue from '@/views/AdminDepartmentView.vue';
import AdminAddDepartmentViewVue from '@/views/AdminAddDepartmentView.vue';
import AdminProfileViewVue from '@/views/AdminProfileView.vue';
import DoctorProfileViewVue from '@/views/DoctorProfileView.vue';
import ReceptionProfileViewVue from '@/views/ReceptionProfileView.vue';
import DoctorHomeViewVue from '@/views/DoctorHomeView.vue';
import ReceptionHomeViewVue from '@/views/ReceptionHomeView.vue';
import DoctorAppointmentViewVue from '@/views/DoctorAppointmentView.vue';
import DoctorMedicalViewVue from '@/views/DoctorMedicalView.vue';
import ReceptionMedicalViewVue from '@/views/ReceptionMedicalView.vue';
import ReceptionAllAppViewVue from '@/views/ReceptionAllAppView.vue';
import ReceptionPatientViewVue from '@/views/ReceptionPatientView.vue';
import ReceptionMakeAppViewVue from '@/views/ReceptionMakeAppView.vue';
import AdminEditDoctorViewVue from '@/views/AdminEditDoctorView.vue';
import AdminEditDepartmentViewVue from '@/views/AdminEditDepartmentView.vue';
import AdminEditReceptionViewVue from '@/views/AdminEditReceptionView.vue';
import ReceptionEditPatientViewVue from '@/views/ReceptionEditPatientView.vue';
import ReceptionAddPatientViewVue from '@/views/ReceptionAddPatientView.vue';
import ReceptionNewPatientViewVue from '@/views/ReceptionNewPatientViewVue.vue';
// import DoctorAddTreatmentViewVue from "@/views/DoctorAddTreatmentView.vue";
import ReceptionInvoiceViewVue from '@/views/ReceptionInvoiceView.vue';
import ReceptionDepartmentViewVue from '@/views/ReceptionDepartmentView.vue';
import AdminReviewsViewVue from '@/views/AdminReviewsView.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeViewVue,
  },

  {
    path: '/Services',
    name: 'Services',
    component: ServicesViewVue,
  },

  {
    path: '/department',
    name: 'Department',
    component: DepartmentsViewVue,
  },

  {
    path: '/before&after',
    name: 'BeforeAfter',
    component: BeforeAfterViewVue,
  },

  {
    path: '/reviews',
    name: 'Reviews',
    component: ReviewsViewVue,
  },

  {
    path: '/Team',
    name: 'Team',
    component: TeamViewVue,
  },

  {
    path: '/contact-us',
    name: 'ContactUsView',
    component: ContactUsViewVue,
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginViewVue,
  },

  {
    path: '/register',
    name: 'Register',
    component: RegisterViewVue,
  },

  {
    path: '/appointment',
    name: 'Appointment',
    component: AppointmentViewVue,
  },

  // {
  //   path: '/router-name',
  //   name: 'PatientDashView',
  //   component: PatientDashViewVue,
  // },

  {
    path: '/patient-home',
    name: 'PatientHomeView',
    component: PatientHomeViewVue,
  },

  {
    path: '/patient-profile',
    name: 'PatientProfileView',
    component: PatientProfileViewVue,
  },

  {
    path: '/appointment-patient',
    name: 'PatientAppView',
    component: PatientAppViewVue,
  },

  {
    path: '/Make-patient',
    name: 'PatientMakeAppView',
    component: PatientMakeAppViewVue,
  },

  {
    path: '/evaluation',
    name: 'PatientEvaluationView',
    component: PatientEvaluationViewVue,
  },

  // {
  //   path: "/treatment",
  //   name: "PatientTreatmentView",
  //   component: PatientTreatmentViewVue ,
  // },

  {
    path: '/account-patient',
    name: 'PatientAccountView',
    component: PatientAccountViewVue,
  },

  // {
  //   path: '/doctor-name',
  //   name: 'DoctorDashView',
  //   component: DoctorDashViewVue,
  // },

  // {
  //   path: '/admin-name',
  //   name: 'AdminDashView',
  //   component: AdminDashViewVue,
  // },

  {
    path: '/reception-name',
    name: 'ReceptionDashView',
    component: ReceptionDashViewVue,
  },

  {
    path: '/admin-dash',
    name: 'AdminDashboardView',
    component: AdminDashboardViewVue,
  },

  {
    path: '/admin-home',
    name: 'AdminHomeView',
    component: AdminHomeViewVue,
  },

  {
    path: '/admin-doctor',
    name: 'AdminDoctorView',
    component: AdminDoctorViewVue,
  },

  {
    path: '/admin-add-doctor',
    name: 'AdminAddDoctorView',
    component: AdminAddDoctorViewVue,
  },

  {
    path: '/admin-reception',
    name: 'AdminReceptionView',
    component: AdminReceptionViewVue,
  },

  {
    path: '/admin-add-Reception',
    name: 'AdminAddReceptionView',
    component: AdminAddReceptionViewVue,
  },

  {
    path: '/admin-department',
    name: 'AdminDepartmentView',
    component: AdminDepartmentViewVue,
  },

  {
    path: '/admin-add-department',
    name: 'AdminAddDepartmentView',
    component: AdminAddDepartmentViewVue,
  },

  {
    path: '/admin-profile',
    name: 'AdminProfileView',
    component: AdminProfileViewVue,
  },

  {
    path: '/doctor-profile',
    name: 'DoctorProfileView',
    component: DoctorProfileViewVue,
  },

  {
    path: '/reception-profile',
    name: 'ReceptionProfileView',
    component: ReceptionProfileViewVue,
  },

  {
    path: '/doctor-home',
    name: 'DoctorHomeView',
    component: DoctorHomeViewVue,
  },
  {
    path: '/reception-home',
    name: 'ReceptionHomeView',
    component: ReceptionHomeViewVue,
  },

  {
    path: '/doctor-appointment',
    name: 'DoctorAppointmentView',
    component: DoctorAppointmentViewVue,
  },

  {
    path: '/doctor-medical-record',
    name: 'DoctorMedicalView',
    component: DoctorMedicalViewVue,
  },

  {
    path: '/reception-medical-record',
    name: 'ReceptionMedicalView',
    component: ReceptionMedicalViewVue,
  },

  {
    path: '/reception-appointment',
    name: 'ReceptionAllAppView',
    component: ReceptionAllAppViewVue,
  },

  {
    path: '/reception-patient',
    name: 'ReceptionPatientView',
    component: ReceptionPatientViewVue,
  },

  {
    path: '/reception-make-app',
    name: 'ReceptionMakeAppView',
    component: ReceptionMakeAppViewVue,
  },

  {
    path: '/admin-edit-doctor',
    name: 'AdminEditDoctorView',
    component: AdminEditDoctorViewVue,
  },

  {
    path: '/admin-edit-department',
    name: 'AdminEditDepartmentView',
    component: AdminEditDepartmentViewVue,
  },

  {
    path: '/admin-edit-Reception',
    name: 'AdminEditReceptionView',
    component: AdminEditReceptionViewVue,
  },

  {
    path: '/reception-edit-patient',
    name: 'ReceptionEditPatientView',
    component: ReceptionEditPatientViewVue,
  },

  {
    path: '/reception-add-patient',
    name: 'ReceptionAddPatientView',
    component: ReceptionAddPatientViewVue,
  },

  // {
  //   path: "/doctor-treatment-tracking",
  //   name: "DoctorAddTreatmentView",
  //   component: DoctorAddTreatmentViewVue,
  // },

  {
    path: '/reception-invoice',
    name: 'ReceptionInvoiceView',
    component: ReceptionInvoiceViewVue,
  },

  {
    path: '/reception-ok',
    name: 'ReceptionDepartmentView',
    component: ReceptionDepartmentViewVue,
  },
  {
    path: '/reception-new-patient',
    name: 'ReceptionNewPatient',
    component: ReceptionNewPatientViewVue,
  },
  {
    path: '/admin-reviews',
    name: 'AdminReviewView',
    component: AdminReviewsViewVue,
  },

  //  path: '/about',
  //  name: 'about',
  // route level code-splitting
  // this generates a separate chunk (about.[hash].js) for this route
  // which is lazy-loaded when the route is visited.
  // component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
