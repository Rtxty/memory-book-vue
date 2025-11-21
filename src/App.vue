<template>
  <div id="app" class="app-root" :style="bgStyle">
    <router-view />
  </div>
</template>

<script>
import background from './assets/background.jpg'
export default {
  computed: {
    bgStyle() {
      return {
        backgroundImage: `url(${background})`,
        backgroundSize: 'cover',
        minHeight: '100vh',
      }
    },
  },
}
</script>

<style>
.app-root {
  font-family: Inter, Arial, sans-serif;
  color: #111;
  overflow-x: hidden;
}
</style>
