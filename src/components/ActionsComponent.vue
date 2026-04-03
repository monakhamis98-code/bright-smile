<template>
  <div class="d-grid gap-2 col-6 mx-auto text-center">
    <router-link
      class="btn btn-primary btn-lg menu-item"
      v-for="item in items"
      :key="item.id"
      :to="item.to"
    >
      <i :class="[iconStyles, item.icon]"></i>{{ item.name }}
    </router-link>
  </div>
</template>

<script>
export default {
  props: { items: Array },
  data() {
    const iconStyles = 'fas fa-lg icon-before-text';
    return { iconStyles };
  },
};
</script>

<style scoped>
.menu-item {
  color: black;
  text-decoration: none;
}

.menu-item:hover {
  text-decoration: none;
  background-color: rgb(160, 255, 255);
  background-size: 30px;
}

.d-grid {
  background-color: white;
  padding: 50px;
  min-width: 1000px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
}

.btn-primary {
  background-color: white;
  color: blue;
  border: 2px solid blue;
  border-radius: 10px;
  font-size: 40px;
  margin: 10px;
  padding: 10px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0px 3px 6px rgba(0, 0, 0, 0.1); /* تعيين الظلال هنا */
  transition: box-shadow 0.3s ease-in-out; /* إضافة تأثير انتقالي للظلال */
}

.btn-primary:hover {
  background-color: blue;
  color: white;
  box-shadow: 0px 6px 12px rgba(0, 0, 0, 0.2); /* تعيين الظلال عند التحويم بالماوس */
}

.icon-before-text {
  margin-right: 50px; /* تغيير المسافة بين الأيقونة والنص حسب احتياجاتك */
  justify-content: flex-start;
  font-size: 2em;
}
</style>
