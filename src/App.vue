<script setup>
import { ref, reactive, onMounted, onBeforeUnmount } from 'vue'
import NavBar from './components/NavBar.vue'
import SectionTitle from './components/SectionTitle.vue'
import ProjectCard from './components/ProjectCard.vue'
import { roles, about, socials, experience, projects, skills, certs, publication, contact } from './data'

const typed = ref('')
let timer, ri = 0, ci = 0, deleting = false
function tick() {
  const word = roles[ri]
  typed.value = word.slice(0, ci)
  if (!deleting && ci === word.length) { deleting = true; timer = setTimeout(tick, 1400); return }
  if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % roles.length }
  ci += deleting ? -1 : 1
  timer = setTimeout(tick, deleting ? 40 : 80)
}
onMounted(tick)
onBeforeUnmount(() => clearTimeout(timer))

const form = reactive({ name: '', email: '', message: '' })
function send() {
  const subject = encodeURIComponent(`Message from ${form.name}`)
  const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)
  window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`
}
const chipTones = ['bg-sun/60', 'bg-sky/60', 'bg-pink/60']
const expTones = ['bg-sun/60', 'bg-sky/60', 'bg-pink/60', 'bg-mint/60']
</script>

<template>
  <NavBar />
  <main id="top" class="mx-auto max-w-6xl px-5">
    <!-- Hero: photo on a sunny blob with a sticker -->
    <section class="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
      <div>
        <p class="glass inline-block -rotate-2 rounded-full bg-pink/60 px-4 py-1 font-extrabold">Hi there! 👋</p>
        <h1 class="mt-5 text-6xl font-extrabold leading-[0.95] sm:text-7xl">I'm Anita Zahara</h1>
        <p class="mt-5 text-3xl font-extrabold">
          <span class="text-sky">{{ typed }}</span><span class="animate-pulse text-sky">|</span>
        </p>
        <p class="mt-4 max-w-md text-lg font-semibold text-muted">I build Android and web apps that are clear, fast, and fun to use.</p>
        <div class="mt-8 flex flex-wrap gap-4">
          <a href="/cv/CV-Anita Zahara.pdf" target="_blank" class="btn bg-sun/60">Download CV</a>
          <a href="#projects" class="btn bg-white/50">See my projects</a>
        </div>
      </div>
      <div class="relative mx-auto w-full max-w-md">
        <div class="aspect-square w-full rounded-[42%_58%_55%_45%/50%_45%_55%_50%] border border-white/70 bg-sun/60 shadow-xl"></div>
        <img src="/img/asset/anita.png" alt="Anita Zahara" class="absolute bottom-0 left-1/2 w-[90%] -translate-x-1/2" />
        <span class="glass absolute right-0 top-6 rotate-6 rounded-2xl bg-mint/60 px-4 py-2 font-extrabold">Kotlin + Compose</span>
      </div>
    </section>

    <section id="about" class="scroll-mt-24 py-16">
      <SectionTitle title="About me" />
      <div class="grid gap-6 md:grid-cols-2">
        <p class="card bg-sky/20 p-8 text-lg font-semibold">{{ about.intro }}</p>
        <div class="card p-8">
          <p class="text-lg font-semibold text-muted">{{ about.detail }}</p>
          <ul class="mt-5 flex flex-wrap gap-3">
            <li v-for="(s, i) in socials" :key="s.name">
              <a :href="s.href" target="_blank" rel="noopener" :class="chipTones[i % 3]" class="btn py-1.5 text-sm">{{ s.name }}</a>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="experience" class="scroll-mt-24 py-16">
      <SectionTitle title="Experience" />
      <article class="card p-8">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h3 class="text-2xl font-bold">{{ experience.company }}</h3>
          <p class="rounded-full border border-white/70 bg-sun/60 px-4 py-1 text-sm font-extrabold">{{ experience.period }}</p>
        </div>
        <p class="mt-1 font-bold text-muted">{{ experience.role }}</p>
        <p class="mt-5 font-semibold">{{ experience.summary }}</p>
        <ul class="mt-4 grid gap-4 sm:grid-cols-2">
          <li v-for="(s, i) in experience.systems" :key="s.name" :class="expTones[i % 4]" class="rounded-2xl border border-white/70 p-5 shadow-lg backdrop-blur-md">
            <h4 class="font-display text-lg font-bold">{{ s.name }}</h4>
            <span class="mt-2 inline-block rounded-full border border-white/70 bg-white/50 px-3 py-0.5 text-xs font-extrabold">{{ s.tech }}</span>
            <a v-if="s.link" :href="s.link" target="_blank" rel="noopener" class="mt-3 block break-all font-bold underline">{{ s.link.replace('https://', '') }}</a>
          </li>
        </ul>
      </article>
    </section>

    <section id="projects" class="scroll-mt-24 py-16">
      <SectionTitle title="Projects" text="Web and mobile work, from health-center systems to a Compose cashier app." />
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard v-for="(p, i) in projects" :key="p.title" :project="p" :index="i" />
      </div>
    </section>

    <section id="skills" class="scroll-mt-24 py-16">
      <SectionTitle title="Skills" text="Languages and tools I use to build apps." />
      <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        <li v-for="s in skills" :key="s.name" class="card flex flex-col items-center gap-3 p-5 transition hover:-translate-y-1">
          <svg viewBox="0 0 24 24" class="h-12 w-12" role="img" :aria-label="s.name"><path :d="s.path" :fill="'#' + s.hex" /></svg>
          <span class="text-sm font-extrabold">{{ s.name }}</span>
        </li>
      </ul>
    </section>

    <section id="certificates" class="scroll-mt-24 py-16">
      <SectionTitle title="Certificates" text="Courses I completed for Android and machine learning." />
      <div class="grid gap-6 sm:grid-cols-2">
        <figure v-for="c in certs" :key="c.title" class="card p-4">
          <img :src="c.img" :alt="c.title" loading="lazy" class="w-full rounded-2xl border border-white/70" />
          <figcaption class="mt-3 px-1 font-extrabold">{{ c.title }}</figcaption>
        </figure>
      </div>
    </section>

    <section id="publication" class="scroll-mt-24 py-16">
      <SectionTitle title="Publication" />
      <article class="card bg-lilac/50 p-8 sm:p-10">
        <h3 class="max-w-3xl text-2xl font-bold sm:text-3xl">{{ publication.title }}</h3>
        <p class="mt-3 max-w-3xl font-semibold">{{ publication.desc }}</p>
        <a :href="publication.link" target="_blank" rel="noopener" class="btn mt-6 bg-white/50">Read the paper</a>
      </article>
    </section>

    <section id="contact" class="scroll-mt-24 py-16">
      <SectionTitle title="Contact" text="Want to work together, especially on a website or app? Send me a message." />
      <div class="grid gap-6 md:grid-cols-5">
        <div class="card bg-mint/40 p-8 md:col-span-2">
          <p class="text-lg font-extrabold">{{ contact.email }}</p>
          <p class="mt-1 font-semibold">{{ contact.place }}</p>
        </div>
        <form @submit.prevent="send" class="card space-y-4 p-6 sm:p-8 md:col-span-3">
          <label class="block font-extrabold">Name <input v-model="form.name" required class="field" /></label>
          <label class="block font-extrabold">Email <input v-model="form.email" type="email" required class="field" /></label>
          <label class="block font-extrabold">Message <textarea v-model="form.message" required rows="4" class="field"></textarea></label>
          <button class="btn bg-sun/60">Send message</button>
        </form>
      </div>
    </section>
  </main>

  <footer class="py-10 text-center text-sm font-bold text-muted">© {{ new Date().getFullYear() }} Anita Zahara. Made with Vue 3 and Tailwind CSS.</footer>
</template>