<template>
  <section class="services-section" id="services">
    <div class="services">
      <h1>OUR SERVICES</h1>
      <h2>
        Learn About The Services Of Bright Smile Center, Which Is Characterized
        By High Quality And The Best In The World...
      </h2>
    </div>

    <div class="image-services">
      <img src="../assets/SERVERS.png" alt=" OUR SERVERS" />
    </div>

    <div class="boxes-services">
      <div class="box-services">
        <img src="../assets/insurance-policy1.jpg" alt="Insurance companies" />
        <h2>Insurance Companies</h2>
        <h4>Learn about the insurance companies supported by our center:</h4>
        <ul>
          <li>United Insurance Company</li>
          <li>National Insurance Company</li>
          <li>Adeer Insurance Company</li>
        </ul>
      </div>

      <div class="box-services">
        <img src="../assets/ToothMoney.jpg" alt="Decisiveness" />
        <h2>Decisiveness</h2>
        <h4>
          Visit our center and benefit from the best discounts and offers:
        </h4>
        <p>20% discount on teeth cleaning</p>
        <p>5% discount on dental veneers</p>
      </div>

      <div class="box-services">
        <img src="../assets/dental-emergency.jpg" alt="Emergency department" />
        <h2>Emergency Department</h2>
        <p>
          Bright Smile Center provides you with treatment services for emergency
          cases until 11:00pm. You can now relieve your pain at night from our
          center.
        </p>
      </div>

      <div class="box-services">
        <img src="../assets/pppppppp.png" alt="Electronic payment" />
        <h2>Electronic Payment</h2>
        <p>
          Bright Smile Center has provided you with the electronic payment
          service to be more secure. Now you can pay your account from the
          comfort of your home.
        </p>
      </div>
    </div>
  </section>
  <HeaderComponent />
  <FooterComponent />
</template>
<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';
export default {
  name: 'ServicesView',
  
  components: {
    HeaderComponent, 
    FooterComponent,
  },
};
</script>
