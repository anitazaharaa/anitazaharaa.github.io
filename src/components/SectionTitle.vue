<script setup>
defineProps({ title: String, text: String })
</script>

<template>
  <header class="mb-8 max-w-2xl">
    <h2 class="text-4xl font-extrabold sm:text-5xl">{{ title }}</h2>
    <p v-if="text" class="mt-2 text-lg font-semibold text-muted">{{ text }}</p>
  </header>
</template>