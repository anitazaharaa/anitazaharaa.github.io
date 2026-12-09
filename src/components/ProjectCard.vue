<script setup>
defineProps({ project: Object, index: Number })
const tones = ['bg-sun', 'bg-sky', 'bg-pink', 'bg-mint', 'bg-lilac']
</script>

<template>
  <article class="card flex flex-col overflow-hidden">
    <img :src="project.img" :alt="project.title" loading="lazy" class="aspect-video w-full border-b-2 border-ink object-cover object-top" />
    <div class="flex flex-1 flex-col p-6">
      <h3 class="text-xl font-bold leading-snug">{{ project.title }}</h3>
      <p class="mt-2 flex-1 font-semibold text-muted">{{ project.desc }}</p>
      <a :href="project.link" target="_blank" rel="noopener" :class="tones[index % 5]" class="btn mt-5 self-start py-2 text-sm">Open project</a>
    </div>
  </article>
</template>