<template>
  <div class="sidebar">
    <h2
      style="
        font-size: 30px;
        font-weight: bold;
        text-align: center;
        margin-bottom: 100px;
      "
    >
      {{ title }}
    </h2>
    <ul style="list-style: none; padding-top;: 40px">
      <li style="margin-bottom: 10px" v-for="item in items" :key="item.id">
        <router-link
          :to="item.to"
          class="menu-item"
          style="font-size: 25px; text-decoration: none; color: black"
        >
          <i :class="item.icon" style="margin-right: 10px"></i>{{ item.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    items: Array,
    title: String,
  },
};
</script>

<style scoped>
.sidebar {
  background-color: white; /* تغيير لون الخلفية إلى اللون الأزرق */
  color: black;
  padding: 20px;
  min-width: 200px;
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
  margin-right: 20px;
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
</style>
