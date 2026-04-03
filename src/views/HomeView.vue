<template>
  <div class="home-view" id="home" style="margin-top: -1.7%">
    <div
      id="carouselExampleControls"
      class="carousel slide"
      data-ride="carousel"
    >
      <div class="carousel-inner">
        <div class="carousel-item active">
          <img
            src="../assets/backround.jpg"
            class="image-backround"
            alt="First Slider"
          />
        </div>
        <div class="carousel-caption">
          <h1 class="text-uppercase text-center font-weight-bold display-1">
            BE CONFIDENT IN YOUR SMILE
          </h1>
          <p class="text-center lead font-weight-bold display-5">
            Let us help you achieve and maintain your beautiful smile!
          </p>
          <div class="text-center">
            <router-link to="/login" class="btn btn-primary">Login</router-link>
            <router-link to="/register" class="btn btn-primary"
              >Register</router-link
            >
          </div>
          <!-- <div class="text-center mt-3">
            <router-link to="/appointment" class="btn btn-primary"
              >Request Appointment</router-link
            >
          </div> -->
        </div>
      </div>
    </div>
    <HeaderComponent />
    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';
export default {
  name: 'HomeView',
  
  components: {
    HeaderComponent, 
    FooterComponent,
  },
};
</script>


