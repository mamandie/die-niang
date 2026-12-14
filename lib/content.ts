export type Lang = "fr" | "en";

export interface Project {
  id: string;
  title: string;
  description: { fr: string; en: string };
  tags: string[];
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  format?: "web" | "mobile" | "web-mobile";
}

export interface Experience {
  id: string;
  period: string;
  role: { fr: string; en: string };
  company: string;
  description: { fr: string; en: string };
}

export interface SkillGroup {
  category: { fr: string; en: string };
  items: string[];
}

export interface Service {
  id: string;
  icon: "code" | "smartphone" | "server" | "layers";
  title: { fr: string; en: string };
  description: { fr: string; en: string };
}

export const profile = {
  name: "DIÉ NIANG",
  role: {
    fr: "Développeuse Full Stack | Web/Mobile",
    en: "Full Stack Developer | Web/Mobile",
  },
  location: "Baobab, Dakar — Sénégal",
  email: "dieniang32@gmail.com",
  github: "https://github.com/Die-tech-web",
  linkedin: "https://www.linkedin.com/in/di%C3%A9-niang/",
};

export const skills: SkillGroup[] = [
  {
    category: { fr: "Frontend", en: "Frontend" },
    items: ["JavaScript / TypeScript", "React", "Angular"],
  },
  {
    category: { fr: "Mobile", en: "Mobile" },
    items: ["Flutter", "Dart"],
  },
  {
    category: { fr: "Backend", en: "Backend" },
    items: ["PHP / Laravel", "Node.js / Express", "Python", "R"],
  },
  {
    category: { fr: "Données & outils", en: "Data & tools" },
    items: ["PostgreSQL", "MySQL", "SQLite", "Docker", "Git / GitHub", "WordPress"],
  },
];

export const projects: Project[] = [
  {
    id: "ayos-staff-platform",
    title: "AYOS Staff",
    description: {
      fr: "Conception et développement d’une plateforme connectant établissements hôteliers, intérimaires et administrateurs. La solution intègre la gestion des missions, les plannings, le pointage par QR code, la validation des heures, une messagerie et des tableaux de bord. Application mobile développée avec Flutter et déploiement sur AWS Lightsail automatisé via GitHub Actions.",
      en: "Design and development of a platform connecting hotels, temporary staff and administrators. The solution includes assignment management, scheduling, QR code time tracking, timesheet approval, messaging and dashboards. Mobile app built with Flutter and deployment to AWS Lightsail automated through GitHub Actions.",
    },
    tags: ["React", "TypeScript", "Tailwind CSS", "Flutter", "Dart", "Node.js", "NestJS", "PostgreSQL", "Prisma", "AWS Lightsail", "PM2", "GitHub Actions"],
    image: "/projects/ayos-staff.webp",
    demoUrl: "https://ayostaff.com/",
    featured: true,
    format: "web-mobile",
  },
  {
    id: "cabinet-meal",
    title: "Cabinet MEAL",
    description: {
      fr: "Plateforme web moderne et responsive conçue avec un frontend Next.js et une API NestJS.",
      en: "Modern responsive platform built with a Next.js frontend and NestJS API.",
    },
    tags: ["Next.js", "NestJS"],
    image: "/projects/cabinet-meal.png",
    demoUrl: "https://www.cabinet-meal.com/",
    featured: true,
  },
  {
    id: "goa",
    title: "GIE Opportunité d’Afrique",
    description: {
      fr: "Conception et développement d’un site vitrine moderne et responsive présentant les activités du GIE dans l’agriculture, le maritime, les technologies et le commerce. Le site intègre des animations fluides, des pages dédiées à chaque domaine et un formulaire de contact.",
      en: "Design and development of a modern, responsive website showcasing the GIE’s activities in agriculture, maritime, technology and trade. The site features fluid animations, dedicated pages for each sector and a contact form.",
    },
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "PHP"],
    image: "/projects/goa.webp",
    demoUrl: "https://goa.sn/",
    featured: true,
  },
  {
    id: "ayos-flow",
    title: "AYOS Flow",
    description: {
      fr: "Application web réalisée dans le cadre d'une mission Full Stack Web & Mobile pour AYOS-SOLUTIONS.",
      en: "Web application delivered as part of a Full Stack Web & Mobile engagement for AYOS-SOLUTIONS.",
    },
    tags: ["Web", "Full Stack"],
    image: "/projects/ayos-flow.png",
    demoUrl: "https://ayosflow.com/",
  },
  {
    id: "genesis",
    title: "GENESIS",
    description: {
      fr: "Site web réalisé dans le cadre d'une mission freelance pour AYOS-SOLUTIONS.",
      en: "Website delivered as part of a freelance engagement for AYOS-SOLUTIONS.",
    },
    tags: ["Web", "Full Stack"],
    image: "/projects/genesis.png",
    demoUrl: "https://www.genesis-formations.fr/",
  },
  {
    id: "ayos-staff",
    title: "AYOS Staff Mobile",
    description: {
      fr: "L’espace salarié AYOS, dans une application mobile : consulter ses missions, retrouver son planning et garder ses documents à portée de main. Développée avec Flutter et une API NestJS.",
      en: "The AYOS employee workspace in a mobile app: view assignments, check schedules and keep documents close at hand. Built with Flutter and a NestJS API.",
    },
    tags: ["Flutter", "Dart", "NestJS", "TypeScript"],
    image: "",
    demoUrl: "https://apps.apple.com/us/app/ayostaff/id6822764716",
    format: "mobile",
  },
  {
    id: "akacare",
    title: "AkaCare E-santé",
    description: {
      fr: "Plateforme numérique dédiée au suivi et à la gestion de données de santé.",
      en: "Digital platform dedicated to health monitoring and health data management.",
    },
    tags: ["Web", "API", "Data"],
    image: "/projects/akacare.png",
    demoUrl: "https://aka-care.akassaa.com/",
    repoUrl: "https://github.com/Akassaa/aka-care",
  },
];

export const experiences: Experience[] = [
  {
    id: "akassaa",
    period: "Février 2026 — Août 2026",
    role: {
      fr: "Développeuse Web, Mobile & Data",
      en: "Web, Mobile & Data Developer",
    },
    company: "AKASSAA",
    description: {
      fr: "Participation au développement de solutions digitales dans la santé et le web, notamment AkaCare E-santé et Nongo Dara. Intervention sur le frontend, le backend et les données.",
      en: "Contributed to digital health and web solutions, including AkaCare E-health and Nongo Dara, across frontend, backend and data.",
    },
  },
  {
    id: "cabinet-meal",
    period: "Avril 2026 — Juin 2026",
    role: { fr: "Développeuse Full Stack Web", en: "Full Stack Web Developer" },
    company: "CABINET MEAL",
    description: {
      fr: "Conception et développement d'une plateforme web moderne et responsive avec Next.js et NestJS.",
      en: "Designed and built a modern responsive web platform with Next.js and NestJS.",
    },
  },
  {
    id: "ayos-solutions",
    period: "Février 2026 — Août 2026",
    role: { fr: "Développeuse Full Stack Web & Mobile — Freelance", en: "Full Stack Web & Mobile Developer — Freelance" },
    company: "AYOS-SOLUTIONS",
    description: {
      fr: "Développement de sites et applications web/mobile, réalisation frontend/backend et optimisation des performances.",
      en: "Built web and mobile applications across frontend and backend, with performance optimization.",
    },
  },
  {
    id: "ompay",
    period: "Novembre 2025",
    role: { fr: "Développeuse Full Stack Mobile", en: "Full Stack Mobile Developer" },
    company: "OMPAY",
    description: {
      fr: "Développement d'une application mobile modulaire de paiement avec API REST sécurisée, backend Laravel, frontend Flutter, documentation Swagger et déploiement Docker/Render.",
      en: "Built a modular mobile payment app with a secure REST API, Laravel backend, Flutter frontend, Swagger documentation and Docker/Render deployment.",
    },
  },
];

export const services: Service[] = [
  {
    id: "web",
    icon: "code",
    title: { fr: "Développement Web", en: "Web Development" },
    description: {
      fr: "Applications web modernes, rapides et évolutives avec React et Next.js.",
      en: "Modern, fast and scalable web applications built with React and Next.js.",
    },
  },
  {
    id: "mobile",
    icon: "smartphone",
    title: { fr: "Applications Mobiles", en: "Mobile Apps" },
    description: {
      fr: "Applications mobiles performantes développées avec Flutter et Dart.",
      en: "High-performance mobile applications built with Flutter and Dart.",
    },
  },
  {
    id: "backend",
    icon: "server",
    title: { fr: "Architecture Backend", en: "Backend Architecture" },
    description: {
      fr: "APIs REST sécurisées, backends Laravel et Node.js, et bases de données relationnelles.",
      en: "Secure REST APIs, Laravel and Node.js backends, and relational databases.",
    },
  },
  {
    id: "consulting",
    icon: "layers",
    title: { fr: "Données", en: "Data" },
    description: {
      fr: "Manipulation et intégration des données au cœur des solutions web et mobiles.",
      en: "Data handling and integration at the heart of web and mobile solutions.",
    },
  },
];

export const stats = [
  { value: "5", label: { fr: "Réalisations présentées", en: "Featured projects" } },
  { value: "3", label: { fr: "Expériences professionnelles", en: "Professional experiences" } },
  { value: "Web + Mobile", label: { fr: "Spécialisation", en: "Specialization" } },
];

export const education = [
  { degree: "Master 1", field: { fr: "Génie Logiciel et Systèmes d’Information", en: "Software Engineering and Information Systems" }, school: "ESP Dakar" },
  { degree: "Licence 3", field: { fr: "Licence 3", en: "Bachelor's degree" }, school: "Université de Bambey" },
  { degree: "Sonatel Academy", field: { fr: "Développement Web/Mobile", en: "Web/Mobile Development" }, school: "Sonatel Academy" },
];
