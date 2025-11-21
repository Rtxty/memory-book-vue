<template>
  <div class="card" @click="$emit('open', hero)">
    <img :src="hero.photo" alt="photo" />
    <div class="name">{{ fullName }}</div>
  </div>
</template>

<script>
export default {
  props: { hero: Object },
  computed: {
    fullName() {
      return `${this.hero.name} ${this.hero.givenName || ''}`.trim()
    }
  }
}
</script>

<style scoped>
.card {
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
  background: white;
}
.card img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}
.name {
  padding: 8px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.2;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
