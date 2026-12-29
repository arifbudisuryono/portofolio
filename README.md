# Arif Budi Suryono's portfolio

My personal website, with my projects, skills, work experience and contact details.

**[See it live at arifbudisuryono.my.id](https://www.arifbudisuryono.my.id/)**

[![Home page of the portfolio website](./public/image/porto-home.webp)](https://www.arifbudisuryono.my.id/)

## Pages

- **Home:** a short introduction, my CV and social links
- **About:** skills, experience and education in tabs
- **Project:** a slider with each project's screenshot, description and stack
- **Contact:** a form that opens WhatsApp with the message already filled in

Six vertical bars sweep across the screen each time you change pages.

## Built with

| | |
| --- | --- |
| Interface | React 19, Tailwind CSS 4 |
| Animation | Framer Motion |
| Slider | Swiper |
| Routing | React Router 7 |
| Build | Vite 6 |

I built it with the help of AI.

## Run it locally

You need Node.js and npm.

```bash
git clone https://github.com/arifbudisuryono/portofolio.git
cd portofolio
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

To make a production build, run `npm run build`. The result goes to the `dist` folder.

## Where things are

```
public/image/            Screenshots and photos
src/pages/               One file per page
src/components/Layouts/  Sections such as About, Project and Contact
src/components/Elements/ Buttons and page transitions
```

To add a project, edit the list at the top of `src/components/Layouts/ProjectSection.jsx`.
