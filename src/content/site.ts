import { nairalenz } from "./nairalenz";
import { priceTracker } from "./price-tracker";
import { meetingToTickets } from "./meeting-to-tickets";
import { opendashboard } from "./opendashboard";

export const caseStudies = [priceTracker, meetingToTickets, nairalenz, opendashboard];

export const site = {
  name: "Ibraheem Olasupo",
  role: "Product designer",
  intro:
    "I design and build products for AI and SaaS teams. Lately I’ve been designing end to end, from the problem to a working demo you can click through.",
  currently: ["Designing and running product at Ymir Labs AS (now Orizon AS)", "Building the Micro-interactions Lab"],
  company: { name: "Ymir Labs AS (now Orizon AS)", href: "https://www.linkedin.com/company/ymirlabsstartupstudio/home/" },
  /** Names inside the Currently lines that become links */
  currentlyLinks: [
    { name: "Ymir Labs AS (now Orizon AS)", href: "https://www.linkedin.com/company/ymirlabsstartupstudio/home/" },
    { name: "Micro-interactions Lab", href: "https://micro-interactions-lab.vercel.app" },
  ],
  email: "hello@ibraheemolasupo.com",
  links: {
    linkedin: "https://www.linkedin.com/in/ibraheemolasupo/",
    x: "https://x.com/Chumskiii",
    github: "https://github.com/blakwizard",
    dribbble: "https://dribbble.com/ibraheemolasupo",
    resume: "https://drive.google.com/file/d/1LhaZGSLkQxFuhg1iaM-MpavAQjntFIqn/view?usp=sharing",
  },
  work: [
    {
      slug: "price-history-tracker",
      title: "Price History Tracker",
      meta: "2026 · Live product",
      line: "A Chrome extension that watches a product’s price and tells you if today is a good time to buy.",
      image: "/media/pt-hero-poster.webp",
      video: "/media/pt-hero.mp4",
      live: "https://chromewebstore.google.com/detail/ffknacoblceabnceedmmedgmelimpneg",
      github: "https://github.com/blakwizard/price-history-tracker",
    },
    {
      slug: "meeting-to-tickets",
      title: "Meeting to Tickets",
      meta: "2026 · Exploration",
      line: "Turns client calls into tickets for Linear, with the unclear parts flagged for review before anything is sent.",
      image: "/media/mtt-hero-poster.webp",
      video: "/media/mtt-hero.mp4",
      live: "https://meeting-to-tickets.vercel.app",
      github: "https://github.com/blakwizard/meeting-to-tickets",
    },
    {
      slug: "nairalenz",
      title: "NairaLenz",
      meta: "2026 · Exploration",
      line: "Reads a Nigerian bank statement, takes out money that only moved between your own accounts, and shows where your naira really went.",
      image: "/media/nl-flow-poster.webp",
      video: "/media/nl-flow.mp4",
      live: "https://nairalenz.vercel.app",
      github: "https://github.com/blakwizard/nairalenz",
    },
    {
      slug: "opendashboard",
      title: "Opendashboard",
      meta: "2025 · Client work",
      line: "An AI assistant, a mobile version and new features for a live workspace, designed to look like they were always there.",
      image: "/media/od-card-1280.webp",
      imageSet: "/media/od-card-640.webp 640w, /media/od-card-1280.webp 1280w, /media/od-card-1920.webp 1920w",
      live: "https://opendashboard.app/auth/sign-in",
    },
  ],
  about: {
    photos: ["/media/photo-1.webp", "/media/photo-2.webp", "/media/photo-3.webp", "/media/photo-4.webp"],
    paragraphs: [
      "I came to design through front-end development in 2019. I studied product design alongside a Computer Science degree at the University of Ilorin, Nigeria, and graduated with First Class Honours. I freelanced for startups along the way, and moved into full-time product design in my final year.",
      "Today I work across design and product. I shape the problem, design the flow, and build a demo I can test. AI helps me move faster at every step, from tickets to prototypes.",
    ],
    experience: [
      { years: "2024 – now", company: "Ymir Labs AS (now Orizon AS)", role: "Product design and product · Contract, remote" },
      { years: "2025", company: "Opendashboard", role: "Product designer · Contract, remote" },
      { years: "2022 – 2024", company: "KodeDict", role: "Product designer · Contract, remote" },
    ],
    outside: "Outside work: manhwa, anime, the gym, and phone photography.",
  },
  explorations: [
    { name: "Grift AI", text: "Landing page for an AI assistant for support teams", href: "https://grift-ai.framer.website/" },
    { name: "BinGo Recycling", text: "Site for a doorstep pickup service for reusable household items", href: "https://bingo-recycling.framer.website/" },
    { name: "Alex Morgan", text: "Portfolio for a design engineer", href: "https://alex-folio.framer.website/" },
  ],
  also: [
    { name: "Micro-interactions Lab", text: "Interactions for AI and SaaS products, designed and built", meta: "Live ↗", href: "https://micro-interactions-lab.vercel.app" },
    { name: "What Fashion Designers Taught Me About Product Design", text: "Writing", meta: "Aug 2026", href: "/writing/what-fashion-designers-taught-me-about-product-design" },
  ],
};
