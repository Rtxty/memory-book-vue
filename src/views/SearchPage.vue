<template>
  <div class="page search">
    <HeaderBar :hide-buttons="true" :white-text="true" />

    <div class="search-body">
      <h2>ПОИСК ПО БАЗЕ ГЕРОЕВ</h2>

      <div class="search-box">
        <input v-model="value" placeholder="Кого вы ищите" @focus="showKeyboard = true" readonly />
      </div>

      <div v-if="showKeyboard" class="keyboard-wrap">
        <VirtualKeyboard v-model="value" @enter="onEnter" />
      </div>

      <div class="actions">
        <button class="btn-home" @click="$router.push('/')">На главную</button>
      </div>
    </div>
  </div>
</template>

<script>
import HeaderBar from '../components/HeaderBar.vue'
import VirtualKeyboard from '../components/VirtualKeyboard.vue'
import { useHeroesStore } from '@/stores/heroes-store'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

export default {
  components: { HeaderBar, VirtualKeyboard },
  setup() {
    const store = useHeroesStore()
    const router = useRouter()
    const value = ref('')
    const showKeyboard = ref(false)

    function onEnter(val) {
      showKeyboard.value = false
      store.setSearchQuery(val)
      store.clearFilters()
      router.push('/')
    }

    return { value, showKeyboard, onEnter }
  }
}
</script>

<style scoped>
.search-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px;
  color: white;
}

.search-body h2 {
  margin-bottom: 30px;
  font-size: 1.5rem;
}

.search-box {
  position: relative;
  margin-bottom: 20px;
}

.search-box input {
  padding: 12px 0;
  width: 360px;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.6);
  color: white;
  font-size: 16px;
  text-align: center;
  outline: none;
}

.search-box input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.keyboard-wrap {
  margin-top: 20px;
}

.actions {
  margin-top: 40px;
}

.btn-home {
  background: transparent;
  border: 1px solid white;
  color: white;
  padding: 12px 24px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-home:hover {
  background: rgba(255, 255, 255, 0.1);
}
</style>
