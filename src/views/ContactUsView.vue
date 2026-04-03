<template>
  <div class="ContactUs-view" id="contact-us" style="margin-top: -1.7%">
    <div class="carousel-item active">
      <img
        src="../assets/dentalcenter.jpg"
        class="d-block w-100"
        alt="First Slider"
        style="position: relative"
      />
    </div>
    <div class="container mt-5" style="position: absolute">
      <div class="row-contact">
        <div class="col-md-6">
          <div class="contact-left">
            <h2>Contact Us</h2>

            <form>
              <div class="form-group">
                <label for="name">Name</label>
                <input
                  type="text"
                  class="form-control"
                  id="name"
                  placeholder="Enter your name"
                />
              </div>
              <div class="form-group">
                <label for="email">Email</label>
                <input
                  type="email"
                  class="form-control"
                  id="email"
                  placeholder="Enter your email"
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
              <button type="submit" class="btn btn-primary">Submit</button>
            </form>
          </div>
        </div>
        <div class="contact-right">
          <div class="small-box">
            <h4>OUR MAIN OFFICE</h4>
            <p>
              <i class="fas fa-map-marker-alt icon"></i>
              Syria-Damascus-Al-Maliki
            </p>
          </div>

          <div class="small-box">
            <h4>PHONE NUMBER</h4>
            <p><i class="fas fa-phone icon"></i> 098-123-5467</p>
          </div>

          <div class="small-box">
            <h4>EMAIL</h4>
            <p><i class="fas fa-envelope icon"></i>contact@brightsmile.com</p>
          </div>

          <div class="small-box">
            <h4>FAX</h4>
            <p><i class="fas fa-fax icon"></i>223-476-7549</p>
          </div>
        </div>
      </div>
    </div>
    <div style="height: 720px"></div>

    <HeaderComponent />
    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';
export default {
  name: 'ContactUsView',
  components: {
    HeaderComponent, // تضمين المكون كجزء من الصفحة
    FooterComponent,
  },
};
</script>
