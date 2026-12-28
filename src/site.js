// Isi teks situs. Kontak (WhatsApp, email, lokasi) ada di components/Layouts/CTA.jsx.
export const SITE_URL = "https://www.arifbudisuryono.my.id";
export const WHATSAPP = "6285642421457";

export const profile = {
  name: "Arif Budi Suryono",
  role: "Fullstack Web Developer",
  intro:
    "I'm a fullstack developer at PT. UnichemCandi Indonesia. I work with Laravel, PHP and MySQL on the server, and React, JavaScript and Tailwind CSS in the browser.",
  about:
    "I started out running CNC machines, then went to university to study informatics engineering. I have worked in software since 2024.",
  cv: "https://drive.google.com/file/d/1S7SnfaVmV8o5s7pqtmphzCpyUsQsvO9N/view?usp=sharing",
  github: "https://github.com/arifbudisuryono",
  linkedin: "https://www.linkedin.com/in/arif-budi-suryono-15215016b/",
  instagram: "https://www.instagram.com/arifbudisuryono/",
};

// Judul dan deskripsi tiap halaman untuk Google dan pratinjau link.
export const pages = {
  "/": {
    title: "Arif Budi Suryono | Fullstack Web Developer",
    description:
      "Portfolio of Arif Budi Suryono, a fullstack web developer in Indonesia working with Laravel, PHP, MySQL, React and Tailwind CSS.",
  },
  "/about": {
    title: "About | Arif Budi Suryono",
    description:
      "Work experience, education and skills of Arif Budi Suryono, fullstack web developer at PT. UnichemCandi Indonesia.",
  },
  "/project": {
    title: "Projects | Arif Budi Suryono",
    description:
      "Web projects by Arif Budi Suryono, including a QR-based sales system in Next.js and a point of sale app in Laravel.",
  },
  "/contact": {
    title: "Contact | Arif Budi Suryono",
    description: "Contact Arif Budi Suryono about web development work.",
  },
};

export const notFoundPage = {
  title: "Page not found | Arif Budi Suryono",
  description: "This page does not exist.",
};

// Terbaru di atas.
export const experience = [
  { role: "Fullstack Developer", company: "PT. UnichemCandi Indonesia", period: "Jul 2025 – now" },
  { role: "Software Engineer", company: "PT. Media Sarana Digitalindo", period: "Aug 2024 – Jan 2025" },
  { role: "CNC Machine Operator", company: "PT. Mmf Metal Fabrication", period: "2019 – 2021" },
  { role: "CNC Machine Operator", company: "PT. Musashi Autoparts Indonesia", period: "2014 – 2016" },
];

export const education = [
  {
    role: "Bachelor's degree, Informatics Engineering",
    company: "Duta Bangsa University",
    period: "2021 – 2025",
    note: "Focus on intelligent systems and web development.",
  },
];

// Tambah proyek baru dengan menyalin satu blok. `images`, `note`, `live` dan `github` boleh dikosongkan.
export const projects = [
  {
    title: "JayraTrack",
    description:
      "An internal sales system for teams selling in the field. Every unit gets its own QR code. Sales staff scan it to record a deal, and the app saves the buyer, the time and the GPS location. Managers see stock, sales history and a map of sales, with access set by role. Built with the help of AI.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS"],
    images: [
      { src: "/image/jayratrack-dashboard.webp", alt: "JayraTrack dashboard with stock, revenue and latest transactions", w: 1000, h: 667 },
      { src: "/image/jayratrack-qr.webp", alt: "JayraTrack item page with a QR code for each unit in stock", w: 1000, h: 667 },
    ],
    note: "Internal app, shown with sample data.",
  },
  {
    title: "Point of sale and stock app",
    description:
      "A sales app for a business with more than one warehouse. Staff create orders or quotations, stock is updated with each sale, and the dashboard warns when an item runs low. It prints invoices, receipts and delivery notes.",
    stack: ["Laravel 12", "Blade", "Alpine.js", "Tailwind CSS"],
    images: [
      { src: "/image/pos-dashboard.webp", alt: "Point of sale dashboard with today's revenue, recent sales and low stock items", w: 1000, h: 667 },
      { src: "/image/pos-order.webp", alt: "New order screen with a product list and order total", w: 1000, h: 667 },
    ],
    note: "Private app, shown with sample data.",
  },
  {
    title: "Website guide for small businesses",
    description:
      "An Indonesian-language site that helps small businesses choose a domain, hosting and website tools. I run it as a side project.",
    stack: ["Content", "SEO"],
  },
  {
    title: "Car rental app",
    description:
      "A rental site with two sides. Customers register, browse cars and book them. Admins manage the cars, customers, users and transactions. Built during college.",
    stack: ["CodeIgniter 3", "Bootstrap"],
    images: [
      { src: "/image/rental-store.webp", alt: "Customer page listing rental cars with daily prices", w: 616, h: 410 },
      { src: "/image/rental-admin.webp", alt: "Admin dashboard with menus for users, customers, cars and transactions", w: 794, h: 528 },
    ],
    github: "https://github.com/arifbudisuryono/rental_mobil",
  },
  {
    title: "This portfolio",
    description:
      "The site you are looking at, built with React and Tailwind CSS with the help of AI. Pages are rendered to HTML at build time so they load fast and search engines can read them.",
    stack: ["React", "Tailwind CSS", "Vite"],
    images: [{ src: "/image/portfolio.webp", alt: "Home page of the Arif Budi Suryono portfolio", w: 1200, h: 675 }],
    github: "https://github.com/arifbudisuryono/portofolio",
  },
];
