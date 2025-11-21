<template>
  <div class="page detail">
    <HeaderBar />
    <div class="detail-body" v-if="hero">
      <div class="info-section">
        <h2 class="hero-name">{{ hero.name }} {{ hero.givenName ? ' ' + hero.givenName : '' }}</h2>

        <div class="info-grid">
          <div class="info-item">
            <div class="label">Год рождения</div>
            <div class="value">{{ hero.birthYear }}</div>
          </div>
          <div class="info-item">
            <div class="label">Место рождения</div>
            <div class="value">{{ hero.birthPlace }}</div>
          </div>
          <div class="info-item">
            <div class="label">Звание</div>
            <div class="value">{{ hero.rank }}</div>
          </div>
          <div class="info-item">
            <div class="label">Призван в армию</div>
            <div class="value">{{ formatDate(hero.drafted) }}</div>
          </div>
          <div class="info-item">
            <div class="label">Как погиб</div>
            <div class="value">{{ hero.causeOfDeath }}</div>
          </div>
          <div class="info-item">
            <div class="label">Место гибели</div>
            <div class="value">{{ hero.deathPlace }}</div>
          </div>
          <div class="info-item">
            <div class="label">Захоронение</div>
            <div class="value">{{ hero.burial }}</div>
          </div>
          <div class="info-item">
            <div class="label">Дата гибели</div>
            <div class="value">{{ formatDate(hero.deathDate) }}</div>
          </div>
        </div>

        <div class="buttons">
          <button class="btn-transparent" @click="$router.push('/')">На главную</button>
          <button class="btn-red" @click="nextHero">
            Следующий герой
            <img src="/src/assets/medal-icon.svg" class="medal-icon" />
          </button>
        </div>
      </div>

      <div class="photo-section">
        <img :src="hero.photo" alt="photo" />
      </div>
    </div>
  </div>
</template>

<script>
import HeaderBar from '../components/HeaderBar.vue'
import { useHeroesStore } from '@/stores/heroes-store'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

export default {
  components: { HeaderBar },
  props: ['id'],
  setup(props) {
    const router = useRouter()
    const store = useHeroesStore()


    const id = computed(() => Number(props.id))

    const hero = computed(() => {
      return (
        store.heroes.find(h => h.id === id.value) ||
        store.filteredHeroes.find(h => h.id === id.value) ||
        store.heroes[0]
      )
    })

    function formatDate(dateString) {
      if (!dateString) return ''
      return new Date(dateString).toLocaleDateString('ru-RU')
    }

    function nextHero() {
      const list =
        store.filteredHeroes.length > 0 ? store.filteredHeroes : store.heroes

      const currentIndex = list.findIndex(h => h.id === id.value)

      const nextIndex =
        currentIndex === -1 ? 0 : (currentIndex + 1) % list.length

      const nextHero = list[nextIndex]

      if (nextHero) {
        router.push(`/hero/${nextHero.id}`)
      }
    }

    return { hero, nextHero, formatDate }
  }
}
</script>

<style scoped>
.detail-body {
  display: flex;
  gap: 40px;
  padding: 40px;
  align-items: flex-start;
}

.info-section {
  flex: 1;
}

.hero-name {
  font-size: 2rem;
  margin-bottom: 30px;
  color: black;
}

.photo-section img {
  width: 300px;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
  flex-shrink: 0;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  font-size: 14px;
  color: #8b0000;
  font-weight: 500;
}

.value {
  font-size: 16px;
  font-weight: 600;
  color: black;
}

.buttons {
  margin-top: 40px;
  display: flex;
  gap: 16px;
}

.btn-transparent {
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.4);
  color: black;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-transparent:hover {
  background: rgba(0, 0, 0, 0.1);
}

.btn-red {
  background: #c00;
  color: #fff;
  border: none;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.3s ease;
}

.btn-red:hover {
  background: #a00;
}

.medal-icon {
  width: 18px;
  height: 18px;
}
</style>
