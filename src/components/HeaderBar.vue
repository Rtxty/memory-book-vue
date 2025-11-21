<template>
  <header class="header">

    <div class="top-row">
      <img class="logo" :src="logo" alt="logo" />
      <div class="title-block" :class="{ 'white-text': whiteText }">
        <div class="museum">Музей Боевой и Трудовой Славы</div>
        <div class="city">город Александров</div>
      </div>
    </div>


    <div class="bottom-row" v-if="!hideButtons">
      <button class="btn red" @click="$router.push('/search')">
        <img class="icon" :src="searchIcon" />
        ПОИСК ГЕРОЯ
      </button>

      <button
        class="btn ghost"
        :class="{ active: isFilterActive }"
        @click="$emit('toggle-filters')"
      >
        <img class="icon" :src="isFilterActive ? filterActiveIcon : filterIcon" />
        <span>{{ isFilterActive ? 'ФИЛЬТР АКТИВЕН' : 'ФИЛЬТР' }}</span>
      </button>

      <div class="wall" :class="{ 'white-text': whiteText }">
        <template v-if="searchMode">
          РЕЗУЛЬТАТЫ ПОИСКА
          <span class="results-count">{{ searchResultsCount }}</span>
        </template>
        <template v-else> СТЕНА ПАМЯТИ </template>
      </div>

      <div class="scroll-wrapper">
        <div class="scroll" ref="scrollSync"></div>
      </div>
    </div>
  </header>
</template>

<script>
import logo from '../assets/logo.png'
import searchIcon from '../assets/search-icon.svg'
import filterIcon from '../assets/filter-icon.svg'
import filterActiveIcon from '../assets/filter-icon-active.svg'

export default {
  props: {
    isFilterActive: { type: Boolean, default: false },
    hideButtons: { type: Boolean, default: false },
    whiteText: { type: Boolean, default: false },
    searchMode: { type: Boolean, default: false },
    searchResultsCount: { type: Number, default: 0 },
  },
  data() {
    return {
      logo,
      searchIcon,
      filterIcon,
      filterActiveIcon,
    }
  },
  methods: {

    getFullName(hero) {
      return `${hero.name} ${hero.givenName || ''}`.trim()
    }
  }
}
</script>

<style scoped>
.header {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 18px 28px;
}

.top-row {
  display: flex;
  align-items: center;
}

.logo {
  width: 72px;
  height: 72px;
  object-fit: contain;
  margin-right: 12px;
}

.title-block {
  display: flex;
  flex-direction: column;
  color: black;
}

.title-block.white-text {
  color: white;
}

.museum {
  font-weight: 700;
  font-size: 1.1rem;
}

.city {
  font-size: 0.95rem;
  opacity: 0.85;
}

.bottom-row {
  display: flex;
  align-items: center;
  gap: 14px;
}

.btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
}

.btn.red {
  background: #c00;
  color: #fff;
}

.btn.ghost {
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.4);
  color: black;
}

.btn.ghost.active {
  background: #c00;
  color: #fff;
  border-color: transparent;
}

.icon {
  width: 20px;
  height: 20px;
}

.wall {
  font-weight: 700;
  margin-left: 8px;
  color: black;
  display: flex;
  align-items: center;
  gap: 12px;
}

.wall.white-text {
  color: white;
}

.results-count {
  background: #c00;
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.9rem;
  min-width: 30px;
  text-align: center;
}

.scrollbar-placeholder {
  width: 32px;
  text-align: center;
}
</style>
