import type { Lang } from "./content"

export const dictionary = {
  nav: {
    about: { fr: "À propos", en: "About" },
    skills: { fr: "Compétences", en: "Skills" },
    projects: { fr: "Projets", en: "Projects" },
    experience: { fr: "Parcours", en: "Experience" },
    education: { fr: "Formation", en: "Education" },
    services: { fr: "Services", en: "Services" },
    contact: { fr: "Contact", en: "Contact" },
  },
  hero: {
    greeting: { fr: "Bonjour, je suis", en: "Hi, I'm" },
    tagline: {
      fr: "Je conçois et développe des applications web et mobiles élégantes, performantes et centrées sur l'utilisateur.",
      en: "I design and build elegant, performant and user-focused web and mobile applications.",
    },
    ctaProjects: { fr: "Voir mes projets", en: "View my work" },
    ctaContact: { fr: "Me contacter", en: "Get in touch" },
    available: { fr: "Disponible pour de nouveaux projets", en: "Available for new projects" },
  },
  about: {
    title: { fr: "À propos de moi", en: "About me" },
    p1: {
      fr: "Développeuse Full Stack Web/Mobile, titulaire d’un Master 1 en Génie Logiciel et Systèmes d’Information à l’ESP de Dakar, je crée des applications modernes, performantes et sécurisées.",
      en: "Full Stack Web/Mobile developer with a Master's-level education in Software Engineering and Information Systems at ESP Dakar, I build modern, performant and secure applications.",
    },
    p2: {
      fr: "Rigoureuse, autonome et adaptable, j’interviens sur le développement web et mobile de bout en bout, du frontend au backend et aux données.",
      en: "Rigorous, autonomous and adaptable, I work end-to-end across web and mobile development, from frontend and backend to data.",
    },
  },
  skills: {
    title: { fr: "Compétences", en: "Skills" },
    subtitle: {
      fr: "Les technologies avec lesquelles je travaille au quotidien.",
      en: "The technologies I work with every day.",
    },
  },
  projects: {
    title: { fr: "Projets récents", en: "Recent projects" },
    subtitle: {
      fr: "Une sélection de réalisations récentes.",
      en: "A selection of recent work.",
    },
    demo: { fr: "Voir le projet", en: "View project" },
    code: { fr: "GitHub", en: "GitHub" },
  },
  experience: {
    title: { fr: "Parcours professionnel", en: "Experience" },
    subtitle: {
      fr: "Mon évolution au fil des années.",
      en: "My journey over the years.",
    },
  },
  education: {
    title: { fr: "Formation", en: "Education" },
    subtitle: { fr: "Mon parcours académique et professionnel.", en: "My academic and professional training." },
  },
  services: {
    title: { fr: "Services", en: "Services" },
    subtitle: {
      fr: "Ce que je peux apporter à votre projet.",
      en: "What I can bring to your project.",
    },
  },
  contact: {
    title: { fr: "Travaillons ensemble", en: "Let's work together" },
    subtitle: {
      fr: "Une idée, un projet, une question ? Écrivez-moi.",
      en: "An idea, a project, a question? Drop me a message.",
    },
    firstName: { fr: "Prénom", en: "First name" },
    name: { fr: "Nom", en: "Last name" },
    email: { fr: "Email", en: "Email" },
    phone: { fr: "Téléphone (facultatif)", en: "Phone (optional)" },
    message: { fr: "Message", en: "Message" },
    firstNamePlaceholder: { fr: "Votre prénom", en: "Your first name" },
    namePlaceholder: { fr: "Votre nom", en: "Your last name" },
    emailPlaceholder: { fr: "vous@exemple.com", en: "you@example.com" },
    phonePlaceholder: { fr: "+221 77 123 45 67", en: "+221 77 123 45 67" },
    messagePlaceholder: { fr: "Parlez-moi de votre projet...", en: "Tell me about your project..." },
    send: { fr: "Envoyer le message", en: "Send message" },
    sending: { fr: "Envoi en cours...", en: "Sending..." },
    success: { fr: "Message envoyé ! Je vous réponds au plus vite.", en: "Message sent! I'll get back to you soon." },
    error: { fr: "Une erreur est survenue. Réessayez.", en: "Something went wrong. Please try again." },
    unavailable: { fr: "L’envoi est temporairement indisponible. Contactez-moi directement par e-mail.", en: "Sending is temporarily unavailable. Please contact me directly by email." },
    localConfigurationError: { fr: "Envoi non configuré en local : renseignez RESEND_API_KEY dans .env.local, puis redémarrez le serveur.", en: "Local sending is not configured: set RESEND_API_KEY in .env.local, then restart the server." },
    missingFields: { fr: "Renseignez votre prénom, votre nom, votre adresse e-mail et votre message.", en: "Please enter your first name, last name, email address and message." },
    invalidEmail: { fr: "Vérifiez votre adresse e-mail.", en: "Please check your email address." },
    invalidPhone: { fr: "Vérifiez votre téléphone : utilisez 7 à 15 chiffres, avec un indicatif si nécessaire.", en: "Please check your phone number: use 7 to 15 digits, including a country code if needed." },
    tooLong: { fr: "Limitez votre prénom à 100 caractères, votre nom à 200, votre téléphone à 40 et votre message à 5 000.", en: "Limit your first name to 100 characters, last name to 200, phone to 40 and message to 5,000." },
  },
  footer: {
    rights: { fr: "Tous droits réservés.", en: "All rights reserved." },
    built: { fr: "Conçu et développé avec soin.", en: "Designed and built with care." },
  },
} as const

export function t(entry: { fr: string; en: string }, lang: Lang) {
  return entry[lang]
}
