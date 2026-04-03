<template>
  <div class="BeforeAfter-view" id="before&after">
    <div class="tital-before-after">
      <h1>Before And After</h1>
      <h2>A Picture Of The Teeth Before And After Dental Crowns And Veneers</h2>
    </div>
    <div class="before-after">
      <div class="before-after-group">
        <div class="before-after-item">
          <img src="../assets/before-after1.jpg" alt="صورة قبل" />
          <p class="doctor-name">DR.AYMAN HAMADEH</p>
        </div>
        <div class="before-after-item">
          <img src="../assets/before-after4.jpg" alt="صورة بعد" />
          <p class="doctor-name">DR.GHANI AL-KHATIB</p>
        </div>
        <div class="before-after-item">
          <img src="../assets/before-after5.jpg" alt="صورة بعد" />
          <p class="doctor-name">DR.MUHAMMAD AL-ASAAD</p>
        </div>
      </div>
      <div class="before-after-group">
        <div class="before-after-item">
          <img src="../assets/before-after6.jpg" alt="صورة بعد" />
          <p class="doctor-name">DR.OMAR ZAGHLOL</p>
        </div>
        <div class="before-after-item">
          <img src="../assets/before-after7.jpg" alt="صورة بعد" />
          <p class="doctor-name">DR.RAGHAD AL-AHMAD</p>
        </div>
        <div class="before-after-item">
          <img src="../assets/before-after9.jpg" alt="صورة بعد" />
          <p class="doctor-name">DR.ANAS AL-BARGHOUT</p>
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
  name: 'BeforeAfterView',
  components: {
    HeaderComponent, // تضمين المكون كجزء من الصفحة
    FooterComponent,
  },
};
</script>
