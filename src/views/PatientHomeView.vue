<template>
  <div class="Patient-home-view">
    <navbar-component />

    <div class="container">
      <sidebar-component :items="sidebarItems" :title="sidebarTitle" />
      <actions-component :items="actionItems" />
    </div>
  </div>
</template>

<script>
import NavbarComponent from '@/components/NavbarComponent.vue';
import SidebarComponent from '@/components/SidebarComponent.vue';
import ActionsComponent from '@/components/ActionsComponent.vue';
export default {
  components: { NavbarComponent, SidebarComponent, ActionsComponent },
  name: 'PatientHomeView',

  data() {
    const sidebarItems = [
      { id: 1, to: '/patient-home', icon: 'fas fa-home', name: 'Home' },
      { id: 2, to: '/patient-profile', icon: 'fas fa-user', name: 'Profile' },
    ];
    const sidebarTitle = 'Patient';
    const actionItems = [
      {
        id: 1,
        to: '/appointment-patient',
        icon: 'fa-calendar-alt',
        name: 'Appointment',
      },
      {
        id: 2,
        to: '/Make-patient',
        icon: 'fa-edit',
        name: 'Make Appointment',
      },
      {
        id: 3,
        to: '/evaluation',
        icon: 'fa-star',
        name: 'Evaluation',
      },
      {
        id: 4,
        to: '/account-patient',
        icon: 'fa-wallet',
        name: 'Payment Account',
      },
    ];
    return {
      sidebarItems,
      sidebarTitle,
      actionItems,
    };
  },

  methods: {},
};
</script>

<style scoped>
.Patient-home-view {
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
</style>
