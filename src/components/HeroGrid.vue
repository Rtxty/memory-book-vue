<template>
  <div class="hero-grid">
    <div class="grid-container">

      <div class="hero-main" v-if="heroes.length > 0" @click="openHero(heroes[0])">
        <img :src="heroes[0].photo" alt="photo" />
        <div class="name-overlay">{{ getFullName(heroes[0]) }}</div>
      </div>


      <div class="hero-secondary">
        <div v-for="h in heroes.slice(1)" :key="h.id" class="hero-item" @click="openHero(h)">
          <img :src="h.photo" alt="photo" />
          <div class="name-overlay">{{ getFullName(h) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: ['heroes'],
  methods: {
    openHero(h) {
      this.$router.push(`/hero/${h.id}`)
    },
    getFullName(hero) {
      return `${hero.name} ${hero.givenName || ''}`.trim()
    }
  }
}
</script>

<style scoped>
.hero-grid {
  padding: 20px;
  overflow-x: auto;
  scrollbar-width: none;
}

.hero-grid::-webkit-scrollbar {
  display: none;
}

.grid-container {
  display: flex;
  gap: 20px;
  min-width: max-content;
  height: 520px;
}

.hero-main {
  width: 400px;
  height: 100%;
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
}

.hero-main img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


.hero-secondary {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  gap: 20px;
  height: 100%;
}

.hero-item {
  width: 200px;
  height: calc(50% - 10px);
  position: relative;
  cursor: pointer;
  flex-shrink: 0;
  border-radius: 8px;
  overflow: hidden;
}

.hero-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


.name-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  color: white;
  padding: 12px 8px;
  text-align: center;
  font-weight: 500;
  font-size: 14px;
  line-height: 1.2;
}
</style>
