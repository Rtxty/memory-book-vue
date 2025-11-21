  import { ref, computed } from 'vue'
  import { defineStore } from 'pinia'


  const HEROES = [
    {
      id: 1,
      name: 'Иванов',
      givenName: 'Иван Петрович',
      birthYear: 1918,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1939-06-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Смоленск',
      burial: 'кладбище №1',
      deathDate: '1943-07-12',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 2,
      name: 'Петров',
      givenName: 'Алексей Владимирович',
      birthYear: 1920,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1940-05-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Москва',
      burial: 'кладбище №2',
      deathDate: '1942-11-03',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 3,
      name: 'Сидоров',
      givenName: 'Петр Николаевич',
      birthYear: 1915,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1939-08-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Сталинград',
      burial: 'кладбище №3',
      deathDate: '1943-01-15',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 4,
      name: 'Кузнецов',
      givenName: 'Михаил Сергеевич',
      birthYear: 1922,
      birthPlace: 'Александров',
      rank: 'генерал',
      drafted: '1941-01-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Берлин',
      burial: 'кладбище №4',
      deathDate: '1945-04-20',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 5,
      name: 'Александров',
      givenName: 'Сергей Иванович',
      birthYear: 1919,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1939-09-01',
      causeOfDeath: 'пропал без вести',
      deathPlace: 'Ленинград',
      burial: 'неизвестно',
      deathDate: '1943-08-22',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 6,
      name: 'Васильев',
      givenName: 'Николай Петрович',
      birthYear: 1917,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1939-11-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Курск',
      burial: 'братская могила',
      deathDate: '1943-07-05',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 7,
      name: 'Борисов',
      givenName: 'Дмитрий Алексеевич',
      birthYear: 1921,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1940-03-15',
      causeOfDeath: 'ранение',
      deathPlace: 'Харьков',
      burial: 'военное кладбище',
      deathDate: '1942-05-18',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 8,
      name: 'Григорьев',
      givenName: 'Андрей Семенович',
      birthYear: 1916,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1939-07-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Ржев',
      burial: 'мемориал',
      deathDate: '1942-12-10',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 9,
      name: 'Дмитриев',
      givenName: 'Владимир Игоревич',
      birthYear: 1923,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1941-06-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Сталинград',
      burial: 'мамаев курган',
      deathDate: '1942-11-19',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 10,
      name: 'Егоров',
      givenName: 'Павел Васильевич',
      birthYear: 1914,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1939-05-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Севастополь',
      burial: 'морское кладбище',
      deathDate: '1942-07-04',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 11,
      name: 'Жуков',
      givenName: 'Георгий Константинович',
      birthYear: 1913,
      birthPlace: 'Александров',
      rank: 'генерал',
      drafted: '1938-01-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Берлин',
      burial: 'кремлевская стена',
      deathDate: '1945-05-02',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 12,
      name: 'Зайцев',
      givenName: 'Семен Михайлович',
      birthYear: 1920,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1940-02-01',
      causeOfDeath: 'снайперский огонь',
      deathPlace: 'Сталинград',
      burial: 'братская могила',
      deathDate: '1942-10-15',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 13,
      name: 'Ильин',
      givenName: 'Виктор Николаевич',
      birthYear: 1918,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1939-10-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Минск',
      burial: 'парк победы',
      deathDate: '1944-07-03',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 14,
      name: 'Козлов',
      givenName: 'Аркадий Дмитриевич',
      birthYear: 1919,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1939-12-01',
      causeOfDeath: 'авиакатастрофа',
      deathPlace: 'Орел',
      burial: 'городское кладбище',
      deathDate: '1943-08-12',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 15,
      name: 'Лебедев',
      givenName: 'Олег Валерьевич',
      birthYear: 1921,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1940-08-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Киев',
      burial: 'бабий яр',
      deathDate: '1943-11-06',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 16,
      name: 'Морозов',
      givenName: 'Борис Александрович',
      birthYear: 1917,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1939-04-01',
      causeOfDeath: 'обморожение',
      deathPlace: 'Ленинград',
      burial: 'пискаревское кладбище',
      deathDate: '1942-01-30',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 17,
      name: 'Николаев',
      givenName: 'Евгений Павлович',
      birthYear: 1922,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1941-03-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Воронеж',
      burial: 'чижовский плацдарм',
      deathDate: '1942-07-25',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 18,
      name: 'Орлов',
      givenName: 'Станислав Викторович',
      birthYear: 1916,
      birthPlace: 'Александров',
      rank: 'генерал',
      drafted: '1938-06-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Прага',
      burial: 'олимский парк',
      deathDate: '1945-05-09',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 19,
      name: 'Павлов',
      givenName: 'Роман Ильич',
      birthYear: 1920,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1940-07-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'дом Павлова',
      burial: 'мамаев курган',
      deathDate: '1942-09-27',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 20,
      name: 'Романов',
      givenName: 'Геннадий Сергеевич',
      birthYear: 1918,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1939-08-15',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Кенигсберг',
      burial: 'воинский мемориал',
      deathDate: '1945-04-09',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 21,
      name: 'Семенов',
      givenName: 'Артем Валерьевич',
      birthYear: 1919,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1939-11-20',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Будапешт',
      burial: 'кладбище Керепеши',
      deathDate: '1945-02-13',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 22,
      name: 'Тихонов',
      givenName: 'Максим Олегович',
      birthYear: 1921,
      birthPlace: 'Александров',
      rank: 'ефрейтор',
      drafted: '1940-09-01',
      causeOfDeath: 'минометный обстрел',
      deathPlace: 'Варшава',
      burial: 'военное кладбище',
      deathDate: '1944-08-01',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 23,
      name: 'Устинов',
      givenName: 'Вадим Романович',
      birthYear: 1917,
      birthPlace: 'Александров',
      rank: 'сержант',
      drafted: '1939-03-01',
      causeOfDeath: 'погиб в бою',
      deathPlace: 'Вена',
      burial: 'центральное кладбище',
      deathDate: '1945-04-13',
      photo: '/src/assets/hero-photo-1.jpg',
    },
    {
      id: 24,
      name: 'Федоров',
      givenName: 'Игорь Дмитриевич',
      birthYear: 1920,
      birthPlace: 'Александров',
      rank: 'лейтенант',
      drafted: '1940-04-01',
      causeOfDeath: 'танковая атака',
      deathPlace: 'Прохоровка',
      burial: 'танковое поле',
      deathDate: '1943-07-12',
      photo: '/src/assets/hero-photo-1.jpg',
    }
  ]

  export const useHeroesStore = defineStore('heroes', () => {
    const heroes = ref(HEROES)
    const filters = ref({
      dateFrom: 1900,
      dateTo: 1999,
      ranks: [],
      letter: null
    })
    const searchQuery = ref('')


    const filteredHeroes = computed(() => {
      let result = heroes.value


      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase()
        result = result.filter(hero => {
          const fullName = `${hero.name} ${hero.givenName}`.toLowerCase()
          return fullName.includes(query)
        })
      }


      if (filters.value.dateFrom) {
        result = result.filter(hero => hero.birthYear >= filters.value.dateFrom)
      }
      if (filters.value.dateTo) {
        result = result.filter(hero => hero.birthYear <= filters.value.dateTo)
      }


      if (filters.value.ranks.length > 0) {
        result = result.filter(hero => filters.value.ranks.includes(hero.rank))
      }


      if (filters.value.letter) {
        result = result.filter(hero =>
          hero.name && hero.name.startsWith(filters.value.letter)
        )
      }

      return result
    })


    const hasActiveFilters = computed(() => {
      return filters.value.ranks.length > 0 ||
            filters.value.letter !== null ||
            filters.value.dateFrom !== 1900 ||
            filters.value.dateTo !== 1999
    })


    const hasActiveSearch = computed(() => {
      return searchQuery.value !== ''
    })

    function applyFilters(newFilters) {
      filters.value = { ...filters.value, ...newFilters }
    }

    function clearFilters() {
      filters.value = {
        dateFrom: 1900,
        dateTo: 1999,
        ranks: [],
        letter: null
      }
    }

    function setSearchQuery(query) {
      searchQuery.value = query
    }

    return {
      heroes,
      filters,
      searchQuery,
      filteredHeroes,
      hasActiveFilters,
      hasActiveSearch,
      applyFilters,
      clearFilters,
      setSearchQuery
    }
  })
