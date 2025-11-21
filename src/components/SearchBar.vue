  <template>
    <div class="search-bar">
      <input
        v-model="searchValue"
        placeholder="Поиск героя..."
        @input="$emit('update:modelValue', $event.target.value)"
      />
    </div>
  </template>

  <script>
  export default {
    props: ['modelValue'],
    emits: ['update:modelValue'],
    data() {
      return {
        searchValue: this.modelValue
      }
    },
    watch: {
      modelValue(newVal) {
        this.searchValue = newVal
      }
    }
  }
  </script>

  <style scoped>
  .search-bar input {
    width: 100%;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
  }
  </style>
