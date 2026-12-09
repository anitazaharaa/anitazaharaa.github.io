# Anita Zahara – Portfolio

Personal portfolio website of **Anita Zahara**, a Mobile & Web Developer.

🔗 **Live site:** https://anitazaharaa.github.io

## Sections

- **About** – short introduction and education background
- **Experience** – work at PT Home Well Indonesia (IT Staff, Sep 2025 – present)
- **Projects** – selected web and mobile projects
- **Skills** – languages and tools I use
- **Certificates** – Dicoding Android and machine learning courses
- **Publication** – published research journal
- **Contact** – message form that opens the visitor's email app

## Tech Stack

- [Vue 3](https://vuejs.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Simple Icons](https://simpleicons.org/) for skill icons

## Run Locally

Requirements: [Node.js](https://nodejs.org/) 18 or newer.

```bash
git clone https://github.com/anitazaharaa/anitazaharaa.github.io.git
cd anitazaharaa.github.io
npm install
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

The production files are generated in the `dist/` folder.

## Project Structure

```
├── public/            # static files (images, CV, favicon)
│   ├── img/
│   └── cv/
├── src/
│   ├── components/    # NavBar, ProjectCard, SectionTitle
│   ├── data.js        # all content: projects, skills, experience, etc.
│   ├── App.vue        # page layout
│   ├── main.js
│   └── style.css
├── index.html
├── tailwind.config.js
└── vite.config.js
```

To update the content (projects, skills, certificates, experience), edit `src/data.js`.

## Contact

- Email: anitazaharaa@gmail.com
- GitHub: [@anitazaharaa](https://github.com/anitazaharaa)
- Instagram: [@anitazaharaa](https://instagram.com/anitazaharaa)
- LinkedIn: [anitazaharaa](https://linkedin.com/in/anitazaharaa)
