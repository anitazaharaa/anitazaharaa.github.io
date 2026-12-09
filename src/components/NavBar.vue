<script setup>
import { ref } from 'vue'
import { nav } from '../data'

const open = ref(false)
</script>

<template>
  <header class="sticky top-3 z-30 px-3">
    <div class="card mx-auto flex max-w-4xl items-center justify-between rounded-full px-5 py-2">
      <a href="#top" class="font-display text-lg font-extrabold">anita<span class="text-sky">zaharaa</span></a>
      <nav class="hidden items-center gap-1 text-sm font-bold md:flex">
        <a v-for="n in nav" :key="n" :href="'#' + n.toLowerCase()" class="rounded-full px-3 py-1.5 transition hover:bg-sun">{{ n }}</a>
      </nav>
      <button class="rounded-full border-2 border-ink bg-sun px-4 py-1 text-sm font-extrabold md:hidden" @click="open = !open" :aria-expanded="open">Menu</button>
    </div>
    <nav v-if="open" class="card mx-auto mt-2 flex max-w-4xl flex-col gap-3 p-5 font-bold md:hidden">
      <a v-for="n in nav" :key="n" :href="'#' + n.toLowerCase()" @click="open = false">{{ n }}</a>
    </nav>
  </header>
</template>