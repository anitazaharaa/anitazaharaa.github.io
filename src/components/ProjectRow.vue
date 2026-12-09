<script setup>
defineProps({ project: Object })
</script>

<template>
  <article class="grid gap-6 border-t border-ink/15 py-8 md:grid-cols-5 dark:border-white/15">
    <img :src="project.img" :alt="project.title" loading="lazy"
      class="aspect-video w-full rounded-xl object-cover object-top md:col-span-2" />
    <div class="md:col-span-3">
      <h3 class="text-xl font-bold">{{ project.title }}</h3>
      <p class="mt-2 max-w-prose text-ink/75 dark:text-slate-400">{{ project.desc }}</p>
      <a :href="project.link" target="_blank" rel="noopener"
        class="mt-4 inline-block font-semibold text-brand underline-offset-4 hover:underline">View project</a>
    </div>
  </article>
</template>