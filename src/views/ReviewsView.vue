<template>
  <div class="Reviews-view" id="reviews">
    <div class="container">
      <div class="comments">
        <div class="title-comments">
          <h2>
            Thank you for your wonderful words and trust in Bright Smile Center
          </h2>
        </div>
        <div class="comment-evaluation">
          <div class="comment-box">
            <img
              src="https://lh3.googleusercontent.com/a-/ACB-R5QCU-4pptKMBkiJT9JgxvylvaWIz2HUNaVTYPYuYHg=s120-c-c-rp-w64-h64-mo-ba3-br100"
              alt="User Image"
            />
            <div>
              <h4>Omar Alkhateb</h4>
              <div class="rating-stars">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <p>
                نحيي جميع كادر الاطباءوالكادر الإداري في المركز على الكفاءة
                والخدمات الممتازة التي تفوق الوصف والوجوه الباسمة في استقبال
                المرضى جزاهم الله الف خير
              </p>
              <p>2023-07-01</p>
            </div>
          </div>
          <div class="comment-box">
            <img
              src="https://lh3.googleusercontent.com/a/AGNmyxZIJt5-0gzbCYvsK4YvI8-ihEr5rKfWDOuYK7PW=s120-c-c-rp-w64-h64-mo-br100"
              alt="User Image"
            />
            <div>
              <h4>Masah U Alshame</h4>
              <div class="rating-stars">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <p>
                فعلاً الطب أخلاق قبل ما يكون مهنة.. رحتلهم الساعة 10 مساءً بحالة
                طارئة.. Thanks a lot to all of them for their patience and
                kindness.
              </p>
              <p>2023-01-28</p>
            </div>
          </div>

          <div class="comment-box">
            <img
              src="https://lh3.googleusercontent.com/a/AGNmyxb2Vw0bo-vEzfekH-_RmZ1cdcU4z6ovZ3GFyEcQ=s120-c-c-rp-w64-h64-mo-br100"
              alt="User Image"
            />
            <div>
              <h4>Hasan Rehan</h4>
              <div class="rating-stars">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <p>
                Excellent and friendly staff. Good management and clean clinics.
              </p>
              <p>2023-07-21</p>
            </div>
          </div>

          <div class="comment-box">
            <img
              src="https://lh3.googleusercontent.com/a-/ACB-R5SRF3xiyQBxPVzc3E43QktZO85RHd8bCJFybv9bpg=s120-c-c-rp-w64-h64-mo-br100"
              alt="User Image"
            />
            <div>
              <h4>Waleed Arman</h4>
              <div class="rating-stars">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <p>
                كانت تجربتي انا و عائلتي ممتازة بدون شك سيكون المركز وجهتي عند
                مواجهة اي مشاكل في الاسنان مستقبلاً
              </p>
              <p>2023-06-02</p>
            </div>
          </div>

          <div class="comment-box">
            <img
              src="https://lh3.googleusercontent.com/a/AGNmyxaFSjUvEV_IBFZrIY6uOezKSNYDinO2H_aQdLrR=s120-c-c-rp-w64-h64-mo-br100"
              alt="User Image"
            />
            <div>
              <h4>Tala Hamad</h4>
              <div class="rating-stars">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <p>
                The center dentists are very good...it was a great experience.
              </p>
              <p>2023-03-08</p>
            </div>
          </div>

          <div class="comment-box">
            <img
              src="https://lh3.googleusercontent.com/a/AGNmyxb-u_iE9fJ5Y3yBpsnxM2AvM-28tkcyepPJqWIZ=s120-c-c-rp-w64-h64-mo-br100"
              alt="User Image"
            />
            <div>
              <h4>Blal Saeed</h4>
              <div class="rating-stars">
                &#9733; &#9733; &#9733; &#9733; &#9733;
              </div>
              <p>
                لقد تلقيت خدمة رائعة هنا وكانت العملية سريعة ، واعتقدت أن لدي
                مشكلة خطيرة في الأسنان ولكن تم حلها بسهولة من قبل أطباءالمركز
              </p>
              <p>2023-06-28</p>
            </div>
          </div>
        </div>
      </div>

      <a href="#" class="btn btn-primary">Back</a>
    </div>

    <HeaderComponent />
    <FooterComponent />
  </div>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';
export default {
  name: 'ReriewsView',
  components: {
    HeaderComponent, // تضمين المكون كجزء من الصفحة
    FooterComponent,
  },
};
</script>

<style>
.Reviews-view {
  overflow: hidden;
}
</style>
