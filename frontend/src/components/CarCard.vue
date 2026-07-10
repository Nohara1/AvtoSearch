<script setup>
defineProps({
  car: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <article
    class="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-5 shadow-xl shadow-slate-950/30 backdrop-blur-lg motion-safe:transition-all motion-safe:duration-300 motion-safe:hover:-translate-y-1.5 motion-safe:hover:shadow-2xl motion-safe:hover:shadow-cyan-500/20"
  >
    <div
      class="pointer-events-none absolute -right-16 -top-20 size-44 rounded-full bg-cyan-400/10 blur-3xl motion-safe:transition-colors motion-safe:duration-300 group-hover:bg-cyan-400/20"
    ></div>

    <div class="relative">
      <div class="mb-5 aspect-video overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40">
        <img
          :src="car.image || 'https://placehold.co/800x450/0f172a/67e8f9?text=Фото+автомобиля'"
          :alt="`${car.brand} ${car.model}`"
          class="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div class="mb-6 flex items-start justify-between gap-4">
        <div>
          <p class="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
            {{ car.year }} · объявление проверено
          </p>
          <h2 class="text-xl font-bold tracking-tight text-white">
            {{ car.brand }}
            <span class="font-medium text-slate-300">{{ car.model }}</span>
          </h2>
        </div>

        <span
          class="shrink-0 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-emerald-300"
        >
          Проверка ИИ
        </span>
      </div>

      <div
        class="mb-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10"
      >
        <div class="bg-slate-950/40 p-3">
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Двигатель</p>
          <p class="mt-1 text-sm font-medium text-slate-100">{{ car.engine }}</p>
        </div>
        <div class="bg-slate-950/40 p-3">
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Коробка</p>
          <p class="mt-1 text-sm font-medium text-slate-100">{{ car.transmission }}</p>
        </div>
        <div class="bg-slate-950/40 p-3">
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Пробег</p>
          <p class="mt-1 text-sm font-medium text-slate-100">{{ car.mileage }}</p>
        </div>
        <div class="bg-slate-950/40 p-3">
          <p class="text-[10px] uppercase tracking-wider text-slate-500">Кузов</p>
          <p class="mt-1 text-sm font-medium text-slate-100">{{ car.body }}</p>
        </div>
      </div>

      <div class="mb-6 grid gap-3 sm:grid-cols-2">
        <div class="rounded-2xl border border-emerald-300/10 bg-emerald-400/5 p-3.5">
          <p class="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-300">
            <span class="size-1.5 rounded-full bg-emerald-300 shadow-sm shadow-emerald-300"></span>
            Плюсы
          </p>
          <p class="text-sm leading-5 text-emerald-100/80">{{ car.ai.pros }}</p>
        </div>
        <div class="rounded-2xl border border-rose-300/10 bg-rose-400/5 p-3.5">
          <p class="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-rose-300">
            <span class="size-1.5 rounded-full bg-rose-300 shadow-sm shadow-rose-300"></span>
            Минусы
          </p>
          <p class="text-sm leading-5 text-rose-100/80">{{ car.ai.cons }}</p>
        </div>
      </div>

      <div class="flex items-end justify-between gap-4 border-t border-white/10 pt-5">
        <div>
          <p class="text-[10px] uppercase tracking-[0.2em] text-slate-500">Цена в Беларуси</p>
          <p class="mt-1 text-2xl font-black tracking-tight text-emerald-300">{{ car.price }}</p>
        </div>
        <button
          type="button"
          class="grid size-11 place-items-center rounded-full border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 motion-safe:transition hover:border-cyan-200/60 hover:bg-cyan-300/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          :aria-label="`Открыть ${car.brand} ${car.model}`"
        >
          <svg class="size-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  </article>
</template>
