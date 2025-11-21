<template>
  <div class="page">
    <HeaderBar
      :isFilterActive="isFilterActive"
      @toggle-filters="toggleFilters"
      :searchMode="isSearchMode"
      :searchResultsCount="searchResultsCount"
    />

    <FilterPanel
      :visible="filtersVisible"
      @close="filtersVisible = false"
      @apply="onApplyFilters"
      @clear="onClearFilters"
    />

    <main class="content">
      <HeroGrid :heroes="filtered" />
    </main>
  </div>
</template>

<script>
import HeaderBar from '../components/HeaderBar.vue'
import FilterPanel from '../components/FilterPanel.vue'
import HeroGrid from '../components/HeroGrid.vue'
import { useHeroesStore } from '@/stores/heroes-store'
import { computed, ref } from 'vue'

export default {
  components: { HeaderBar, FilterPanel, HeroGrid },
  setup() {
    const store = useHeroesStore()
    const filtersVisible = ref(false)

    const isFilterActive = computed(() => store.hasActiveFilters)
    const filtered = computed(() => store.filteredHeroes)
    const isSearchMode = computed(() => store.hasActiveSearch)
    const searchResultsCount = computed(() => filtered.value.length)

    function toggleFilters() {
      filtersVisible.value = !filtersVisible.value
    }

    function onApplyFilters(payload) {
      store.applyFilters(payload)
      filtersVisible.value = false
    }

    function onClearFilters() {
      store.clearFilters()
      filtersVisible.value = false
    }

    return {
      filtersVisible,
      toggleFilters,
      onApplyFilters,
      onClearFilters,
      filtered,
      isFilterActive,
      isSearchMode,
      searchResultsCount,
    }
  }
}
</script>

<style scoped>
.content {
  padding: 20px;
}
</style>
