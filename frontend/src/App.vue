<script setup>
import { onMounted, ref } from 'vue'
import CarCard from './components/CarCard.vue'

const cars = ref([])
const isLoading = ref(true)
const errorMessage = ref('')

onMounted(async () => {
  try {
    const response = await fetch('http://localhost:3000/api/cars')

    if (!response.ok) {
      throw new Error(`Не удалось загрузить автомобили: ${response.status}`)
    }

    const data = await response.json()
    cars.value = data.map((car, index) => ({
      ...car,
      id: car.id ?? index,
      ai: {
        pros: 'Анализ ожидается...',
        cons: 'Сбор данных...',
      },
    }))
  } catch (error) {
    console.error(error)
    errorMessage.value = 'Сервер недоступен. Пожалуйста, запустите backend (node server.js).'
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div class="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
    <div
      class="pointer-events-none fixed inset-0 bg-radial-[at_12%_8%] from-indigo-500/20 via-slate-950/5 to-slate-950 to-55%"
    ></div>
    <div
      class="pointer-events-none fixed inset-0 bg-radial-[at_88%_90%] from-cyan-500/10 via-transparent to-transparent to-50%"
    ></div>
    <div
      class="pointer-events-none fixed inset-0 opacity-20 [background-image:linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
    ></div>

    <div class="relative mx-auto flex min-h-screen max-w-[1600px] flex-col gap-4 p-4 lg:flex-row lg:gap-6 lg:p-6">
      <aside
        class="flex shrink-0 flex-col rounded-3xl border border-white/20 bg-white/10 p-5 shadow-xl shadow-slate-950/30 backdrop-blur-lg lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:w-72"
      >
        <div class="flex items-center justify-between lg:block">
          <a
            href="#"
            class="inline-flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            aria-label="Главная страница Vector Авто"
          >
            <span
              class="grid size-10 place-items-center rounded-xl border border-cyan-300/30 bg-cyan-300/10 shadow-lg shadow-cyan-500/10"
            >
              <svg class="size-5 text-cyan-200" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m4 7 5.5 12L12 13l2.5 6L20 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span>
              <span class="block text-sm font-black uppercase tracking-[0.18em] text-white">Vector</span>
              <span class="block font-mono text-[9px] uppercase tracking-[0.25em] text-cyan-300">Автоаналитика</span>
            </span>
          </a>

          <span
            class="rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-emerald-300"
          >
            2,4 тыс. онлайн
          </span>
        </div>

        <div class="my-6 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

        <div class="grid grid-cols-2 gap-3 lg:grid-cols-1">
          <button
            type="button"
            class="flex items-center justify-between rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-left text-sm font-semibold text-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Все объявления
            <span class="font-mono text-xs text-cyan-300">2,418</span>
          </button>
          <button
            type="button"
            class="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/20 px-4 py-3 text-left text-sm text-slate-400 motion-safe:transition hover:border-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            Избранное
            <span class="font-mono text-xs">06</span>
          </button>
        </div>

        <div class="mt-5 hidden lg:block">
          <div class="mb-4 flex items-center justify-between">
            <p class="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">Фильтры</p>
            <span class="text-[10px] text-slate-600">Скоро</span>
          </div>
          <div class="space-y-3">
            <div
              v-for="filter in ['Марка и модель', 'Диапазон цен', 'Год выпуска', 'Тип двигателя']"
              :key="filter"
              class="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/20 px-4 py-3 text-sm text-slate-500"
            >
              {{ filter }}
              <span class="text-slate-700">+</span>
            </div>
          </div>
        </div>

        <div class="mt-auto hidden rounded-2xl border border-indigo-300/10 bg-indigo-400/5 p-4 lg:block">
          <p class="text-xs font-semibold text-indigo-200">Пульс рынка от ИИ</p>
          <p class="mt-1 text-xs leading-5 text-slate-500">На этой неделе дизельные авто продаются на 8% быстрее.</p>
        </div>
      </aside>

      <main class="min-w-0 flex-1 px-1 py-4 sm:px-2 lg:px-0 lg:py-6">
        <header class="mb-8 flex flex-col gap-5 px-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Рынок Беларуси · данные онлайн
            </p>
            <h1 class="max-w-2xl text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl xl:text-5xl">
              Найдите главное
              <span class="text-slate-500">в каждом объявлении.</span>
            </h1>
          </div>
          <div class="flex items-center gap-3">
            <span class="size-2 animate-pulse rounded-full bg-emerald-300 shadow-lg shadow-emerald-300/60 motion-reduce:animate-none"></span>
            <p class="font-mono text-[10px] uppercase tracking-widest text-slate-400">Обновлено 12 сек. назад</p>
          </div>
        </header>

        <section aria-labelledby="results-heading">
          <div class="mb-4 flex items-center justify-between px-1">
            <h2 id="results-heading" class="text-sm font-semibold text-slate-300">Подборка от ИИ</h2>
            <p class="font-mono text-[10px] uppercase tracking-widest text-slate-600">{{ cars.length }} авто</p>
          </div>

          <div
            v-if="isLoading"
            class="grid min-h-64 place-items-center rounded-3xl border border-cyan-300/10 bg-cyan-300/5 backdrop-blur-lg"
          >
            <p class="animate-pulse font-mono text-xs uppercase tracking-[0.3em] text-cyan-300 drop-shadow-[0_0_12px_rgba(103,232,249,0.8)] motion-reduce:animate-none">
              Загружаем автомобили...
            </p>
          </div>
          <div
            v-else-if="errorMessage"
            role="alert"
            class="relative grid min-h-72 place-items-center overflow-hidden rounded-3xl border border-rose-300/20 bg-white/10 p-8 text-center shadow-2xl shadow-rose-950/20 backdrop-blur-xl"
          >
            <div class="pointer-events-none absolute -top-24 left-1/2 size-64 -translate-x-1/2 rounded-full bg-rose-400/15 blur-3xl"></div>
            <div class="relative max-w-lg">
              <span
                class="mx-auto grid size-14 place-items-center rounded-2xl border border-rose-300/30 bg-rose-400/10 text-rose-200 shadow-lg shadow-rose-500/10"
              >
                <svg class="size-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 8v5m0 3.5v.01M10.3 4.6 3.4 16.5A2 2 0 0 0 5.1 19h13.8a2 2 0 0 0 1.7-2.5L13.7 4.6a2 2 0 0 0-3.4 0Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </span>
              <p class="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-rose-300">
                Нет соединения
              </p>
              <h3 class="mt-2 text-xl font-bold tracking-tight text-white">Не удалось загрузить автомобили</h3>
              <p class="mt-3 text-sm leading-6 text-slate-300">{{ errorMessage }}</p>
            </div>
          </div>
          <div v-else class="grid gap-5 xl:grid-cols-2">
            <CarCard v-for="car in cars" :key="car.id" :car="car" />
          </div>
        </section>
      </main>
    </div>
  </div>
</template>
