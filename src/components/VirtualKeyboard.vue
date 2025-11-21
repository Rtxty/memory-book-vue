<template>
  <div class="vk">
    <div class="row" v-for="(r, idx) in layout" :key="idx">
      <button v-for="k in r" :key="k" class="key" @click="pressKey(k)">{{ displayKey(k) }}</button>
    </div>

    <div class="row special">
      <button class="key wide" @click="toggleCase">{{ isUpper ? 'АБВ' : 'абв' }}</button>
      <button class="key" @click="toggleLang">EN/RU</button>
      <button class="key wide" @click="pressKey(' ')">ПРОБЕЛ</button>
      <button class="key" @click="backspace">←</button>
      <button class="key action" @click="enter">ENTER</button>
    </div>
  </div>
</template>

<script>
export default {
  props: { modelValue: String },
  emits: ['update:modelValue', 'enter'],
  data() {
    return { isUpper: false, lang: 'ru' }
  },
  computed: {
    layout() {

      const low = ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ']
      const low2 = ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э']
      const low3 = ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю']
      if (this.lang === 'ru') {
        return [this.caseRow(low), this.caseRow(low2), this.caseRow(low3)]
      }

      const en1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']
      const en2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']
      const en3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm']
      return [this.caseRow(en1), this.caseRow(en2), this.caseRow(en3)]
    },
  },
  methods: {
    caseRow(arr) {
      return this.isUpper ? arr.map((c) => c.toUpperCase()) : arr
    },
    displayKey(k) {
      return k
    },
    pressKey(k) {
      this.$emit('update:modelValue', (this.modelValue || '') + k)
    },
    backspace() {
      const v = this.modelValue || ''
      this.$emit('update:modelValue', v.slice(0, -1))
    },
    enter() {
      this.$emit('enter', this.modelValue || '')
    },
    toggleCase() {
      this.isUpper = !this.isUpper
    },
    toggleLang() {
      this.lang = this.lang === 'ru' ? 'en' : 'ru'
    },
  },
}
</script>

<style scoped>
.vk {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
}
.row {
  display: flex;
  gap: 6px;
}
.key {
  padding: 10px 12px;
  border-radius: 6px;
  min-width: 36px;
}
.wide {
  min-width: 140px;
}
.action {
  background: #c00;
  color: #fff;
}
.special {
  margin-top: 8px;
}
</style>
