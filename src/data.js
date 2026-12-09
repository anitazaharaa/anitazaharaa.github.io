import { siHtml5, siCss3, siJavascript, siTypescript, siVuedotjs, siFirebase, siTailwindcss, siJson, siTensorflow, siPhp, siKotlin, siMysql, siNodedotjs, siGit } from 'simple-icons'

export const nav = ['About', 'Experience', 'Projects', 'Skills', 'Certificates', 'Publication', 'Contact']

export const roles = ['Mobile Developer', 'Web Developer']

export const about = {
  intro:
    'As a mobile developer, I design and build responsive, interactive interfaces for mobile apps using Kotlin and XML. I also work with Jetpack Compose and Flutter to make apps that are attractive, efficient, and easy to use.',
  detail:
    'Bachelor of Informatics graduate from Universitas Ahmad Dahlan (GPA 3.46, finished in 3.5 years) with experience in web and mobile development, digital administration, and organizational work. Strong communication, time management, and a proactive attitude, alone or in a team.'
}

export const experience = {
  company: 'PT Home Well Indonesia',
  role: 'IT Staff',
  period: 'Sep 2025 – Present',
  summary: 'In my first year here I have built four systems for the company, all with Vue.js:',
  systems: [
    { name: 'Clinic system', tech: 'Vue.js' },
    { name: 'Recruitment system', tech: 'Vue.js', link: 'https://recruitment.zucca-id.com' },
    { name: 'Security system', tech: 'Vue.js' },
    { name: 'Company profile website', tech: 'Vue.js', link: 'https://zucca-id.com' }
  ]
}

export const socials = [
  { name: 'GitHub', href: 'https://github.com/anitazaharaa' },
  { name: 'Instagram', href: 'https://instagram.com/anitazaharaa' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/anitazaharaa' }
]

export const projects = [
  {
    title: 'Sirekap – Puskesmas Work Program Management',
    img: '/img/portfolio/porto.png',
    desc: 'Information system that helps community health centers plan, run, and report work programs: activity proposals (KAK), accountability reports (LPJ), budgets, and monitoring. Built with the Agile model.',
    link: 'https://github.com/anitazaharaa/Sirekap.git'
  },
  {
    title: 'BaliSnap',
    img: '/img/portfolio/portfolio2.png',
    desc: 'Image detection app that identifies Balinese tourist attractions and typical dishes, gives short cultural descriptions, and recommends nearby places to visit.',
    link: 'https://github.com/ObjekAI'
  },
  {
    title: 'AntikFinder',
    img: '/img/portfolio/portfolio3.png',
    desc: 'Marketplace website for buying and selling antiques. Buyers browse items with origin, history, and authenticity details; sellers manage and promote their products.',
    link: 'http://udsederhana.store/'
  },
  {
    title: 'PosKasirApp',
    img: '/img/portfolio/portofolio5.png',
    desc: 'Android cashier app built with Jetpack Compose: product list and detail, shopping cart with item management, and online payment through a payment gateway.',
    link: 'https://github.com/anitazaharaa/PosKasirApp.git'
  },
  {
    title: 'SiUMKM',
    img: '/img/portfolio/portofolio6.png',
    desc: 'Web app that records and reports revenue data for each MSME in Tasikmalaya Regency.',
    link: 'https://github.com/anitazaharaa/UMKM.git'
  },
  {
    title: 'Phishing & JKN Mobile Workshop',
    img: '/img/portfolio/portfolio4.jpeg',
    desc: 'Community service session for PKK women in Sapen Village on spotting phishing links and using the JKN Mobile app.',
    link: 'https://news.ums.ac.id/id/09/2024/kkn-mas-kelompok-50-memperkenalkan-bahaya-link-phishing-dan-pengenalan-jkn-mobile-di-desa-sapen/'
  }
]

export const skills = [
  siHtml5, siCss3, siJavascript, siTypescript, siVuedotjs, siFirebase, siTailwindcss, siJson,
  siTensorflow, siPhp, siKotlin, siMysql, siNodedotjs, siGit
].map((i) => ({ name: i.title, path: i.path, hex: i.hex }))

export const certs = [
  ['Belajar Pengembangan Aplikasi Intermediate', 'certif1.png'],
  ['Belajar Membuat Aplikasi Android untuk Pemula', 'certif2.png'],
  ['Belajar Fundamental Aplikasi Android', 'certif3.png'],
  ['Belajar Penerapan Machine Learning untuk Android', 'certif4.png']
].map(([title, file]) => ({ title, img: `/img/certified/${file}` }))

export const publication = {
  title: 'Development of a Public Health Center Work Program Management System with the Agile Model',
  desc: 'A work program management information system for a health center in Majalengka, replacing manual Excel and Word records that caused duplicate data, poor integration between units, and risk of data loss.',
  link: 'https://jpti.journals.id/index.php/jpti/article/view/801'
}

export const contact = { email: 'anitazaharaa@gmail.com', place: 'Majalengka, Jawa Barat' }