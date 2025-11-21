import { useHeroesStore } from './heroes-store'

export default {
  heroes: useHeroesStore,
  state: {
    heroes: []
  },
  filteredHeroes: { value: [] },
  hasActiveFilters: { value: false },
  hasActiveSearch: { value: false },
  applyFilters() {},
  clearFilters() {},
  setSearchQuery() {}
}
