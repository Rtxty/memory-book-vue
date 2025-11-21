  <template>
    <div class="filter-wrap" v-if="visible">
      <div class="panel" :style="bgStyle">
        <div class="panel-header">
          <h2>ФИЛЬТРЫ</h2>
          <img src="/src/assets/close-icon.svg" class="close" @click="$emit('close')" />
        </div>

        <section class="section">
          <h3>ДАТА РОЖДЕНИЯ</h3>

          <div class="double-range-container">
            <div class="double-range">
              <input
                type="range"
                min="1900"
                max="1999"
                v-model.number="local.dateFrom"
                @input="updateRange"
                class="range-input range-from"
              />
              <input
                type="range"
                min="1900"
                max="1999"
                v-model.number="local.dateTo"
                @input="updateRange"
                class="range-input range-to"
              />
              <div class="range-track">
                <div class="range-progress" :style="progressStyle"></div>
              </div>
            </div>
          </div>
          <div class="date-inputs">
            <input type="number" v-model.number="local.dateFrom" min="1900" max="1999" />
            <span>—</span>
            <input type="number" v-model.number="local.dateTo" min="1900" max="1999" />
          </div>
        </section>


        <section class="section">
          <h3>ЗВАНИЕ</h3>
          <div class="ranks">
            <div v-for="r in visibleRanks" :key="r" class="rank-item">
              <img
                :src="selectedRanks.includes(r) ? checked : unchecked"
                class="chk"
                @click="toggleRank(r)"
              />
              <span>{{ r }}</span>
            </div>
          </div>
          <button v-if="!showAllRanks" @click="showAllRanks = true" class="link">Показать все</button>
        </section>

        <section class="section">
          <h3>ПО БУКВАМ</h3>
          <div class="letters">
            <div
              v-for="ltr in lettersToShow"
              :key="ltr"
              class="letter"
              :class="{ active: local.letter === ltr }"
              @click="local.letter = local.letter === ltr ? null : ltr"
            >
              {{ ltr }}
            </div>
          </div>
        </section>

        <div class="actions">
          <button class="apply" @click="apply">ПРИМЕНИТЬ</button>
          <button class="clear" @click="clear">ОЧИСТИТЬ</button>
        </div>
      </div>

      <div class="overlay" @click="$emit('close')"></div>
    </div>
  </template>

  <script>
  import bg from '../assets/bg.jpg'
  import unchecked from '../assets/checkbox-unchecked.svg'
  import checked from '../assets/checkbox-checked.svg'

  export default {
    props: { visible: Boolean },
    emits: ['close', 'apply', 'clear'],
    data() {
      return {
        bg,
        unchecked,
        checked,
        showAllRanks: false,
        local: { dateFrom: 1900, dateTo: 1999, letter: null, ranks: [] },
      }
    },
    computed: {
      bgStyle() {
        return { backgroundImage: `url(${bg})`, backgroundSize: 'cover', height: '100%' }
      },
      ranks() {
        return ['ефрейтор', 'сержант', 'лейтенант', 'генерал']
      },
      visibleRanks() {
        return this.showAllRanks ? this.ranks : this.ranks.slice(0, 3)
      },
      lettersToShow() {
        const letters = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('')
        return letters.slice(0, 35)
      },
      selectedRanks() {
        return this.local.ranks
      },
      progressStyle() {
        const min = 1900
        const max = 1999
        const from = ((this.local.dateFrom - min) / (max - min)) * 100
        const to = ((this.local.dateTo - min) / (max - min)) * 100
        return {
          left: `${from}%`,
          right: `${100 - to}%`
        }
      }
    },
    methods: {
      toggleRank(r) {
        const i = this.local.ranks.indexOf(r)
        if (i >= 0) this.local.ranks.splice(i, 1)
        else this.local.ranks.push(r)
      },
      updateRange() {

        if (this.local.dateFrom > this.local.dateTo) {
          this.local.dateTo = this.local.dateFrom
        }
      },
      apply() {
        this.$emit('apply', {
          dateFrom: this.local.dateFrom,
          dateTo: this.local.dateTo,
          ranks: [...this.local.ranks],
          letter: this.local.letter,
        })
      },
      clear() {
        this.local = { dateFrom: 1900, dateTo: 1999, letter: null, ranks: [] }
        this.$emit('clear')
      },
    },
  }
  </script>

  <style scoped>
  .filter-wrap {
    position: fixed;
    inset: 0;
    z-index: 50;
  }
  .panel {
    position: fixed;
    left: 0;
    top: 0;
    width: 25%;
    height: 100%;
    padding: 18px;
    box-sizing: border-box;
    overflow: auto;
    background: white;
  }
  .overlay {
    position: fixed;
    left: 25%;
    right: 0;
    top: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.4);
  }
  .panel-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .section {
    margin-top: 18px;
  }
  .date-inputs {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 12px;
  }
  .date-inputs input {
    width: 80px;
    padding: 6px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }


  .double-range-container {
    margin: 20px 0;
  }

  .double-range {
    position: relative;
    height: 20px;
    display: flex;
    align-items: center;
  }

  .range-track {
    position: absolute;
    width: 100%;
    height: 6px;
    background: #e0e0e0;
    border-radius: 3px;
    pointer-events: none;
  }

  .range-progress {
    position: absolute;
    height: 100%;
    background: #c00;
    border-radius: 3px;
    pointer-events: none;
  }

  .range-input {
    position: absolute;
    width: 100%;
    height: 100%;
    margin: 0;
    background: transparent;
    pointer-events: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
  }

  .range-input::-webkit-slider-thumb {
    pointer-events: all;
    -webkit-appearance: none;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #c00;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  }

  .range-input::-moz-range-thumb {
    pointer-events: all;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #c00;
    cursor: pointer;
    border: 2px solid white;
    box-shadow: 0 2px 4px rgba(0,0,0,0.2);
  }

  .range-input::-webkit-slider-track {
    -webkit-appearance: none;
    background: transparent;
    height: 0;
  }

  .range-input::-moz-range-track {
    background: transparent;
    height: 0;
    border: none;
  }


  .ranks {
    display: flex;
    flex-direction: column;
  }
  .rank-item {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .chk {
    width: 20px;
    height: 20px;
    cursor: pointer;
  }
  .letters {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
  }
  .letter {
    border: 1px solid rgba(0, 0, 0, 0.2);
    padding: 8px;
    text-align: center;
    cursor: pointer;
  }
  .letter.active {
    background: #c00;
    color: #fff;
  }
  .actions {
    margin-top: 20px;
    display: flex;
    gap: 12px;
  }
  .apply {
    background: #c00;
    color: #fff;
    padding: 10px 14px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
  }
  .clear {
    padding: 10px 14px;
    border-radius: 8px;
    border: 1px solid #ccc;
    background: white;
    cursor: pointer;
  }
  .link {
    background: none;
    border: none;
    color: blue;
    cursor: pointer;
    text-decoration: underline;
  }
  </style>
