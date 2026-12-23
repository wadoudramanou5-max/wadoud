export const initialSettings = {
  logoText: 'Wadoud',
  logoSuffix: '.Dev',
  logoImage: '',
  heroImage: '',
};

export const initialSkills = [
  { name: 'HTML', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg' },
  { name: 'PHP', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Python', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'React Native', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Flutter', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'MySQL', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg' },
  { name: 'MongoDB', imageUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg' },
];

export const initialServices = [
  { name: 'Application web', description: "Conception et développement d'applications web modernes pour digitaliser votre entreprise. Je vous permet de quitter le papier et de passer au numérique.", icon: 'bi-code-slash' },
  { name: 'Développement mobile', description: 'Applications mobiles pour iOS et Android.', icon: 'bi-phone' },
  { name: 'UI/UX Design', description: "Conception d'interfaces utilisateur intuitives.", icon: 'bi-palette' },
  { name: 'SEO', description: 'Optimisation pour les moteurs de recherche.', icon: 'bi-search' },
];

export const initialProjects = [
  {
    slug: 'beauty-shop',
    name: 'Beauty-shop',
    category: 'Boutique en ligne',
    description: "Beauty Shop — Boutique en ligne conçue pour aider un petit commerce de cosmétiques à exister sur le web et à toucher des clients au-delà de sa boutique physique. Elle résout le problème du manque de visibilité et de la difficulté de contact pour les petits vendeurs, en offrant une vitrine simple où les clients peuvent découvrir les produits et commander directement, sans démarche compliquée.",
    projectUrl: 'https://beauty-shop-mauve.vercel.app',
    art: '',
  },
  {
    slug: 'blogsphere',
    name: 'BlogSphere',
    category: 'Blog communautaire',
    description: "BlogSphere — Plateforme de blog en ligne qui répond au besoin de partager facilement des idées et des connaissances avec une communauté, sans avoir à gérer soi-même un site complexe. Elle permet à n'importe quel utilisateur de créer un compte, de rédiger et publier ses propres articles, et de s'interagir avec d'autres blogueurs — offrant ainsi un espace d'expression accessible à tous, du débutant au blogueur confirmé.",
    projectUrl: 'https://blog-a0yr.onrender.com/',
    art: '',
  },
  {
    slug: 'flowdesk',
    name: 'FlowDesk',
    category: 'Application web',
    description: "Concept fictif de tableau de bord pour aider une petite équipe à suivre ses tâches, ses clients et ses indicateurs au même endroit.",
    type: 'Concept fictif',
    art: 'dashboard',
  },
  {
    slug: 'movecare',
    name: 'MoveCare',
    category: 'Application mobile',
    description: "Concept fictif d'application mobile pour réserver des séances, suivre ses rendez-vous et échanger avec un professionnel.",
    type: 'Concept fictif',
    art: 'mobile',
  },
  {
    slug: 'naya-studio',
    name: 'Naya Studio',
    category: 'Identité visuelle',
    description: "Concept fictif d'identité visuelle et de vitrine web pour une marque créative qui souhaite présenter ses services avec élégance.",
    type: 'Concept fictif',
    art: 'identity',
  },
];
