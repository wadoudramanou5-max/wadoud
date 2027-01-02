import { useEffect, useRef, useState } from 'react';
import hero from './assets/jj.jpeg';
import beautyShop from './assets/projet.png';
import './App.css';

const technologies = [
  { name: 'HTML', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'JavaScript', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original-wordmark.svg' },
  { name: 'PHP', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Python', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'React Native', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Flutter', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'MySQL', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg' },
  { name: 'MongoDB', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original-wordmark.svg' },
];

const services = [
  { name: 'Application web', description: "Conception et développement d'applications web modernes pour digitaliser votre entreprise. Je vous permet de quitter le papier et de passer au numérique." },
  { name: 'Développement mobile', description: 'Applications mobiles pour iOS et Android.' },
  { name: 'UI/UX Design', description: "Conception d'interfaces utilisateur intuitives." },
  { name: 'SEO', description: 'Optimisation pour les moteurs de recherche.' },
];

const initialContent = {
  settings: { logoText: 'Wadoud', logoSuffix: '.Dev', logoImage: '', heroImage: '' },
  skills: technologies.map((skill, index) => ({ ...skill, id: `initial-${index}`, sortOrder: index })),
  testimonials: [],
  services: services.map((service, index) => ({
    ...service,
    icon: ['bi-code-slash', 'bi-phone', 'bi-palette', 'bi-search'][index],
    id: `initial-${index}`,
    sortOrder: index,
  })),
  projects: [],
};

initialContent.projects = [{
  id: 'portfolio-beaute-shop',
  name: 'Beaut\u00e9 Shop',
  category: 'Boutique en ligne',
  description: 'Une boutique de soins avec catalogue produits et un parcours de commande simple.',
  image: beautyShop,
  link: '',
  type: 'E-commerce',
}];

function Logo({ settings }) {
  if (settings.logoImage) {
    return <img className="brand-image" src={settings.logoImage} alt={`${settings.logoText}${settings.logoSuffix}`} />;
  }
  return <>{settings.logoText}<span>{settings.logoSuffix}</span></>;
}

export function ProjectArtwork({ type }) {
  return (
    <div className={`project-art project-art--${type}`} aria-hidden="true">
      {type === 'dashboard' && (
        <>
          <div className="art-topbar"><b>FD</b><span>FlowDesk</span><i>···</i></div>
          <div className="art-dashboard">
            <aside><b>Vue générale</b><span>Projets</span><span>Équipe</span><span>Rapports</span></aside>
            <div className="art-dashboard-main">
              <div className="art-title-row"><b>Bonjour, équipe</b><span>+ Nouveau projet</span></div>
              <div className="art-stats"><span>Projets actifs<strong>12</strong></span><span>Terminés<strong>08</strong></span><span>À traiter<strong>04</strong></span></div>
              <div className="art-chart"><b>Activité récente</b><div>{[35, 58, 42, 76, 52, 91, 66, 82].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div></div>
            </div>
          </div>
        </>
      )}
      {type === 'mobile' && (
        <div className="art-phone"><div className="art-phone-speaker" /><span className="art-phone-greeting">Bonjour, Amina</span><b>Votre prochaine séance</b><div className="art-appointment"><i>12</i><span>Massage relaxant<br /><small>Jeudi · 10:30</small></span></div><span className="art-phone-action">Réserver une séance</span><div className="art-phone-nav"><i>⌂</i><i>◷</i><i>♡</i><i>●</i></div></div>
      )}
      {type === 'identity' && (
        <div className="art-brand"><span className="art-brand-note">IDENTITÉ VISUELLE · CONCEPT</span><b>N<span>.</span></b><strong>NAYA<br />STUDIO</strong><div className="art-swatches"><i /><i /><i /><i /></div></div>
      )}
    </div>
  );
}

const chatSuggestions = [
  'Quels services proposes-tu ?',
  'Combien coûte un projet ?',
  'Quel est le délai ?',
  'Comment te contacter ?',
];

function getChatReply(message) {
  const text = message.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  if (/\b(bonjour|salut|hello|bonsoir|coucou)\b/.test(text)) {
    return 'Bonjour ! Pose-moi une question sur les services, les tarifs, les délais ou les projets.';
  }
  if (/\b(prix|tarif|cout|coute|budget|combien)\b/.test(text)) {
    return 'Le tarif dépend du type de projet et des fonctionnalités souhaitées. Décris-moi ton besoin pour que Wadoud puisse te proposer un devis personnalisé.';
  }
  if (/\b(delai|temps|duree|quand|rapide)\b/.test(text)) {
    return 'Le délai varie selon la taille du projet et ses fonctionnalités. Contacte Wadoud avec ton idée et ta date souhaitée pour en discuter.';
  }
  if (/\b(service|propose|fait|offre|competence)\b/.test(text)) {
    return 'Wadoud propose le développement web et mobile, la conception UI/UX, le SEO et l’automatisation. Tu veux en savoir plus sur l’un de ces services ?';
  }
  if (/\b(site|web|boutique|ecommerce|e-commerce|internet)\b/.test(text)) {
    return 'Wadoud peut créer un site vitrine, une boutique en ligne ou une application web sur mesure. Quel type de site as-tu en tête ?';
  }
  if (/\b(mobile|application|appli|android|ios)\b/.test(text)) {
    return 'Wadoud développe aussi des applications mobiles, notamment avec React Native et Flutter. Quelle serait l’idée de ton application ?';
  }
  if (/\b(design|ui|ux|maquette|identite|logo)\b/.test(text)) {
    return 'Wadoud peut concevoir des interfaces UI/UX et travailler sur l’identité visuelle de ton projet. Tu as déjà une idée du style recherché ?';
  }
  if (/\b(seo|referencement|google)\b/.test(text)) {
    return 'Wadoud propose l’optimisation SEO pour améliorer la visibilité d’un site dans les moteurs de recherche. Tu as déjà un site en ligne ?';
  }
  if (/\b(contact|joindre|whatsapp|telephone|email|mail|appeler)\b/.test(text)) {
    return 'Tu peux contacter Wadoud par WhatsApp avec le bouton prévu, ou par e-mail à wadoudramanou5@gmail.com.';
  }
  if (/\b(projet|portfolio|realisation|exemple)\b/.test(text)) {
    return 'Tu peux parcourir la section « Projets » du portfolio pour voir des réalisations et des concepts. Quel genre de projet souhaites-tu créer ?';
  }

  return 'Je peux répondre aux questions sur les services, les tarifs, les délais et les projets de Wadoud. Essaie une des questions proposées, ou contacte-le directement sur WhatsApp.';
}

const showcaseStyles = `
:root {
  --sc-bg: #f4f4f2;
  --sc-fg: #0b0b0b;
  --sc-muted: #6b6b6b;
  --sc-accent: #1f8a4c;
  --sc-card: #ffffff;
  --sc-line: rgba(0, 0, 0, 0.08);
}

html[data-theme="dark"] {
  --sc-bg: #0b0b0b;
  --sc-fg: #f4f4f2;
  --sc-muted: #9a9a9a;
  --sc-card: #161616;
  --sc-line: rgba(255, 255, 255, 0.1);
}

body {
  background: var(--sc-bg);
  color: var(--sc-fg);
  transition: background 0.3s, color 0.3s;
}

section[id] { scroll-margin-top: 100px; }

/* Barre de navigation flottante */
.floating-nav {
  position: fixed;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px 8px 16px;
  background: var(--sc-card);
  border: 1px solid var(--sc-line);
  border-radius: 999px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  white-space: nowrap;
  max-width: calc(100vw - 24px);
}

.floating-brand {
  font-weight: 700;
  color: var(--sc-fg);
  text-decoration: none;
  margin-right: 8px;
}

.floating-brand span { color: var(--sc-accent); }

.floating-links {
  display: flex;
  gap: 4px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.floating-links a {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 999px;
  color: var(--sc-muted);
  text-decoration: none;
  font-size: 0.9rem;
}

.floating-links a:hover {
  color: var(--sc-fg);
  background: var(--sc-line);
}

.floating-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.floating-icon {
  color: var(--sc-muted);
  padding: 6px;
  font-size: 1.05rem;
}

.theme-toggle {
  border: 1px solid var(--sc-line);
  background: transparent;
  color: var(--sc-fg);
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 0.85rem;
  cursor: pointer;
}

.floating-cv {
  background: var(--sc-fg);
  color: var(--sc-bg);
  padding: 8px 14px;
  border-radius: 999px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 600;
}

@media (max-width: 768px) {
  .floating-links { display: none; }
  .floating-brand { margin-right: 0; }
}

/* Hero */
.showcase-hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 120px 20px 60px;
}

.showcase-title {
  font-size: clamp(4rem, 16vw, 12rem);
  font-weight: 900;
  line-height: 0.9;
  letter-spacing: -0.04em;
  text-transform: uppercase;
  margin: 0;
  color: var(--sc-fg);
}

.showcase-tagline {
  font-family: Georgia, "Times New Roman", serif;
  font-style: italic;
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin: 12px 0 8px;
  color: var(--sc-fg);
}

.showcase-sub {
  color: var(--sc-muted);
  max-width: 520px;
  margin: 0 auto 28px;
}

.showcase-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-dark-pill,
.btn-light-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 22px;
  border-radius: 999px;
  text-decoration: none;
  font-weight: 600;
}

.btn-dark-pill {
  background: var(--sc-fg);
  color: var(--sc-bg);
}

.btn-light-pill {
  background: var(--sc-card);
  color: var(--sc-fg);
  border: 1px solid var(--sc-line);
}

/* Projets */
.showcase-projects { padding: 40px 0 100px; }

.showcase-projects-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  padding: 0 clamp(20px, 5vw, 80px) 28px;
}

.showcase-h2 {
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 800;
  margin: 0;
  color: var(--sc-fg);
}

.showcase-projects-head p {
  color: var(--sc-muted);
  margin: 4px 0 0;
}

.showcase-controls button {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid var(--sc-line);
  background: var(--sc-card);
  color: var(--sc-fg);
  margin-left: 8px;
}

.showcase-viewport {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding: 0 clamp(20px, 5vw, 80px);
}

.showcase-viewport::-webkit-scrollbar { display: none; }

.showcase-track {
  display: flex;
  gap: 24px;
  width: max-content;
}

.showcase-card {
  width: min(520px, 80vw);
  scroll-snap-align: start;
}

.showcase-card-media {
  aspect-ratio: 16 / 10;
  border-radius: 22px;
  overflow: hidden;
  background: var(--sc-card);
  border: 1px solid var(--sc-line);
}

.showcase-card-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.showcase-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: var(--sc-muted);
  font-size: 2rem;
}

.showcase-card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 14px;
}

.showcase-card-meta h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
  color: var(--sc-fg);
}

.showcase-card-meta a {
  color: var(--sc-fg);
  text-decoration: none;
  font-size: 0.9rem;
}

.showcase-muted {
  color: var(--sc-muted);
  font-size: 0.9rem;
}

.showcase-card p {
  color: var(--sc-muted);
  font-size: 0.95rem;
  margin: 6px 0 0;
}

/* Pied de page */
.showcase-footer {
  border-top: 1px solid var(--sc-line);
  padding: 40px clamp(20px, 5vw, 80px);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  background: var(--sc-card);
}

.showcase-footer-links {
  display: flex;
  gap: 24px;
}

.showcase-footer-links a,
.showcase-footer-icons a {
  color: var(--sc-muted);
  text-decoration: none;
}

.showcase-footer-icons {
  display: flex;
  gap: 16px;
  font-size: 1.2rem;
}

.showcase-footer p {
  color: var(--sc-muted);
  font-size: 0.85rem;
  margin: 0;
}

.typewriter-caret {
  font-style: normal;
  margin-left: 2px;
  animation: caret-blink 1s steps(1) infinite;
}

@keyframes caret-blink {
  50% { opacity: 0; }
}
`;

const heroPhrases = ['développeur fullstack', 'curieux par nature'];

function TypewriterLoop({ phrases }) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    let delay;
    if (!deleting) {
      if (text === current) {
        delay = 1800;
      } else {
        delay = 90;
      }
    } else if (text === '') {
      delay = 400;
    } else {
      delay = 45;
    }

    const timer = setTimeout(() => {
      if (!deleting) {
        if (text === current) {
          setDeleting(true);
        } else {
          setText(current.slice(0, text.length + 1));
        }
      } else if (text !== '') {
        setText(text.slice(0, -1));
      } else {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases]);

  return (
    <span className="typewriter" aria-label={phrases[index]}>
      {text}
      <span className="typewriter-caret" aria-hidden="true">|</span>
    </span>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMode, setChatMode] = useState(null);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: 'Bonjour ! Pose-moi tes questions sur les services, les tarifs ou les délais. Choisis une question ci-dessous ou écris ton message.' }
  ]);
  const [content, setContent] = useState(initialContent);
  const [testimonialDraft, setTestimonialDraft] = useState({ name: '', position: '', quote: '', consent: false });
  const [testimonialSubmitting, setTestimonialSubmitting] = useState(false);
  const [testimonialFeedback, setTestimonialFeedback] = useState({ type: '', text: '' });
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);

  const projectsTrackRef = useRef(null);
  const projectViewportRef = useRef(null);
  const testimonialNameRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetch('/api/content')
      .then((response) => {
        if (!response.ok) throw new Error(`Chargement du contenu impossible (${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (!active) return;
        setContent({
          settings: { ...initialContent.settings, ...data.settings },
          skills: data.skills,
          services: Array.isArray(data.services) ? data.services : initialContent.services,
          testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
          projects: Array.isArray(data.projects) && data.projects.length ? data.projects : initialContent.projects,
        });
      })
      .catch((error) => console.error('Contenu du portfolio indisponible :', error));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!testimonialModalOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    testimonialNameRef.current?.focus();
    const closeOnEscape = (event) => {
      if (event.key === 'Escape' && !testimonialSubmitting) setTestimonialModalOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [testimonialModalOpen, testimonialSubmitting]);

  const navigateProject = (direction) => {
    const viewport = projectViewportRef.current;
    const track = projectsTrackRef.current;
    if (!viewport || !track) return;
    const cards = Array.from(track.children);
    if (!cards.length) return;
    const currentIndex = cards.reduce(
      (closestIndex, card, index) => (
        Math.abs(card.offsetLeft - viewport.scrollLeft) < Math.abs(cards[closestIndex].offsetLeft - viewport.scrollLeft)
          ? index : closestIndex
      ), 0
    );
    const targetIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + direction));
    viewport.scrollTo({
      left: cards[targetIndex].offsetLeft - cards[0].offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name')?.toString().trim();
    const service = formData.get('service')?.toString();
    const description = formData.get('description')?.toString().trim();
    const message = `Bonjour Wadoud, je m'appelle ${name}.\n\nJe souhaite discuter d'un projet : ${service}.\n\nDescription :\n${description}`;
    window.open(`https://wa.me/0197249886?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const handleTestimonialSubmit = async (event) => {
    event.preventDefault();
    setTestimonialSubmitting(true);
    setTestimonialFeedback({ type: '', text: '' });
    try {
      const response = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testimonialDraft),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Envoi impossible pour le moment.');
      setTestimonialDraft({ name: '', position: '', quote: '', consent: false });
      setTestimonialFeedback({ type: 'success', text: result.message });
    } catch (error) {
      setTestimonialFeedback({
        type: 'error',
        text: error.message || 'Le formulaire est momentanément indisponible. Réessaie plus tard.',
      });
    } finally {
      setTestimonialSubmitting(false);
    }
  };

  const sendChatMessage = (message) => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;
    setChatMessages((current) => [
      ...current,
      { from: 'user', text: trimmedMessage },
      { from: 'bot', text: getChatReply(trimmedMessage) },
    ]);
  };

  const handleChatSubmit = (event) => {
    event.preventDefault();
    sendChatMessage(chatInput);
    setChatInput('');
  };

  useEffect(() => {
    const imagesToPreload = [hero];
    const totalSteps = imagesToPreload.length + 2;
    let completed = 0;
    const updateProgress = () => {
      completed++;
      setProgress(Math.min((completed / totalSteps) * 100, 100));
      if (completed >= totalSteps) {
        setTimeout(() => setFadeOut(true), 300);
        setTimeout(() => setLoading(false), 900);
      }
    };
    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = updateProgress;
      img.onerror = updateProgress;
    });
    setTimeout(updateProgress, 400);
    setTimeout(updateProgress, 800);
    const safety = setTimeout(() => {
      setProgress(100); setFadeOut(true);
      setTimeout(() => setLoading(false), 600);
    }, 4000);
    return () => clearTimeout(safety);
  }, []);

  useEffect(() => {
    document.body.style.overflow = (loading || menuOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [loading, menuOpen]);

  useEffect(() => {
    const handleResize = () => { if (window.innerWidth > 992) setMenuOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (loading) return;
    const elements = document.querySelectorAll('[data-reveal]');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
    }
    const observer = prefersReducedMotion || !('IntersectionObserver' in window)
      ? null
      : new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });
    if (observer) {
      document.documentElement.classList.add('motion-ready');
      elements.forEach((element) => observer.observe(element));
    }
    const handleAnchorClick = (event) => {
      const href = event.currentTarget.getAttribute('href');
      if (!href?.startsWith('#')) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    };
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => link.addEventListener('click', handleAnchorClick));
    return () => {
      observer?.disconnect();
      document.documentElement.classList.remove('motion-ready');
      anchorLinks.forEach((link) => link.removeEventListener('click', handleAnchorClick));
    };
  }, [loading]);

  if (loading) {
    return (
      <div className={`loader-screen ${fadeOut ? 'fade-out' : ''}`}>
        <div className="loader-content">
          <div className="loader-logo">
            <img src="/favicon-final.svg" alt="" />
            <span className="loader-wordmark">Wadoud<span>.Dev</span></span>
          </div>
          <div className="loader-bar"><div className="loader-bar-fill" style={{ width: `${progress}%` }} /></div>
          <div className="loader-percent">{Math.round(progress)}%</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <style>{showcaseStyles}</style>
      <div className="chat-widget" aria-live="polite">
        {chatOpen && (
          <div className={`chat-panel chat-panel--${chatMode || 'choice'}`} role="dialog" aria-label="Contacter Wadoud">
            {!chatMode ? (
              <>
                <div className="chat-header">
                  <div><strong>Comment souhaitez-vous échanger ?</strong></div>
                  <button type="button" onClick={() => setChatOpen(false)} aria-label="Fermer"><i className="bi bi-x-lg" /></button>
                </div>
                <div className="chat-choice">
                  <button type="button" className="chat-choice-card" onClick={() => setChatMode('chat')}>
                    <span className="chat-choice-icon"><i className="bi bi-chat-dots" /></span>
                    <div><strong>Chatbot</strong><small>Questions et réponses instantanées</small></div>
                    <i className="bi bi-arrow-right" />
                  </button>
                  <a className="chat-choice-card" href="https://wa.me/0197249886" target="_blank" rel="noopener noreferrer">
                    <span className="chat-choice-icon chat-choice-icon--whatsapp"><i className="bi bi-whatsapp" /></span>
                    <div><strong>WhatsApp</strong><small>Parler directement avec Wadoud</small></div>
                    <i className="bi bi-arrow-up-right" />
                  </a>
                </div>
              </>
            ) : (
              <>
                <div className="chat-header">
                  <div>
                    <span className="chat-status" />
                    <strong>Assistant Wadoud</strong>
                  </div>
                  <button type="button" onClick={() => setChatMode(null)} aria-label="Retour aux options"><i className="bi bi-arrow-left" /></button>
                </div>
                <div className="chat-messages">
                  {chatMessages.map((message, index) => (
                    <div className={`chat-message chat-message--${message.from}`} key={`${message.from}-${index}`}>
                      {message.text}
                    </div>
                  ))}
                  {chatMessages.length === 1 && (
                    <div className="chat-suggestions">
                      {chatSuggestions.map((suggestion) => (
                        <button type="button" key={suggestion} onClick={() => sendChatMessage(suggestion)}>
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <form className="chat-form" onSubmit={handleChatSubmit}>
                  <input
                    value={chatInput}
                    onChange={(event) => setChatInput(event.target.value)}
                    placeholder="Décrivez votre projet…"
                    aria-label="Votre message"
                  />
                  <button type="submit" aria-label="Envoyer"><i className="bi bi-arrow-up-right" /></button>
                </form>
              </>
            )}
          </div>
        )}
        <button
          className="chat-launcher"
          type="button"
          onClick={() => setChatOpen((open) => !open)}
          aria-label={chatOpen ? 'Fermer le chatbot' : 'Ouvrir le chatbot'}
          aria-expanded={chatOpen}
        >
          <i className={`bi ${chatOpen ? 'bi-x-lg' : 'bi-chat-left-text'}`} />
        </button>
      </div>

      <nav className="floating-nav" aria-label="Navigation principale">
        <a className="floating-brand logo" href="#accueil"><Logo settings={content.settings} /></a>
        <ul className="floating-links">
          <li><a href="#accueil"><i className="bi bi-house" /> Accueil</a></li>
          <li><a href="#projets"><i className="bi bi-grid" /> Projets</a></li>
          <li><a href="#apropos"><i className="bi bi-person" /> À propos</a></li>
        </ul>
        <div className="floating-actions">
          <a className="floating-icon" href="mailto:wadoudramanou5@gmail.com" aria-label="E-mail"><i className="bi bi-envelope" /></a>
          <button type="button" className="theme-toggle" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>
            <i className={`bi ${theme === 'light' ? 'bi-moon' : 'bi-sun'}`} /> {theme === 'light' ? 'Sombre' : 'Clair'}
          </button>
          <a className="floating-cv" href="/cv.pdf" download>Télécharger CV <i className="bi bi-download" /></a>
        </div>
      </nav>

      {/* HERO */}
      <section id="accueil" className="showcase-hero">
        <div data-reveal>
          <h1 className="showcase-title">Wadoud</h1>
          <p className="showcase-tagline"><TypewriterLoop phrases={heroPhrases} /></p>
          <p className="showcase-sub">Je transforme vos idées en sites et applications web et mobiles, utiles et soignés.</p>
          <div className="showcase-actions">
            <a href="#contact" className="btn-dark-pill">Réserver un appel <i className="bi bi-arrow-up-right" /></a>
            <a href="#projets" className="btn-light-pill">Explorer mes projets <i className="bi bi-arrow-right" /></a>
          </div>
        </div>
      </section>

      <section id="apropos" className="about-section section-pad">
        <div className="container about-layout">
          <div className="about-portrait-column" data-reveal>
            <span className="section-label">À propos</span>
            <div className="about-portrait">
              <img src={content.settings.heroImage || hero} alt="Portrait de Wadoud" />
              <span>Wadoud</span>
            </div>
          </div>
          <div data-reveal>
            <h2 className="section-title">Salut, moi c’est Wadoud.<br /><span>Je donne vie aux idées sur le web.</span></h2>
            <p className="about-copy">Je crée des applications web et mobiles, des boutiques en ligne et des interfaces claires. Mon travail réunit développement, design d’interface et outils modernes pour répondre à des besoins concrets.</p>
            <a href="#contact" className="hero-text-link">Travaillons ensemble <i className="bi bi-arrow-up-right ms-1" /></a>
          </div>
        </div>
      </section>

      {/* COMPÉTENCES */}
      <section id="competences" className="section-pad">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label" data-reveal>Mon environnement de travail</span>
            <h2 className="section-title" data-reveal>Langages & outils</h2>
          </div>
          <div className="marquee-wrapper" data-reveal>
            <div className="marquee-track">
              {[...content.skills, ...content.skills].map((tech, index) => (
                <div className="tech-card" key={`${tech.id}-${index}`}>
                  <img src={tech.image} alt="" />
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-pad">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label" data-reveal>Ce que je propose</span>
            <h2 className="section-title" data-reveal>Services</h2>
          </div>
          <div className="row g-4">
            {content.services.map((service) => (
              <div className="col-md-6 col-lg-3" key={service.id} data-reveal>
                <div className="premium-card h-100">
                  <div className="card-icon"><i className={`bi ${service.icon || 'bi-code-slash'}`} /></div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJETS */}
      <section id="projets" className="showcase-projects">
        <div className="showcase-projects-head" data-reveal>
          <div>
            <h2 className="showcase-h2">Projets</h2>
            <p>Développement web & mobile</p>
          </div>
          <div className="showcase-controls">
            <button type="button" onClick={() => navigateProject(-1)} aria-label="Précédent"><i className="bi bi-arrow-left" /></button>
            <button type="button" onClick={() => navigateProject(1)} aria-label="Suivant"><i className="bi bi-arrow-right" /></button>
          </div>
        </div>

        <div className="showcase-viewport" ref={projectViewportRef} tabIndex="0">
          <div className="showcase-track" ref={projectsTrackRef}>
            {content.projects.map((project) => (
              <article className="showcase-card" key={project.id}>
                <div className="showcase-card-media">
                  {project.image
                    ? <img src={project.image} alt={project.name} />
                    : <div className="showcase-empty"><i className="bi bi-image" /></div>}
                </div>
                <div className="showcase-card-meta">
                  <h3>{project.name}</h3>
                  {project.link
                    ? <a href={project.link} target="_blank" rel="noopener noreferrer">Voir le site <i className="bi bi-arrow-up-right" /></a>
                    : <span className="showcase-muted">{project.type}</span>}
                </div>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section id="temoignages" className="section-pad">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label" data-reveal>Témoignages</span>
            <h2 className="section-title" data-reveal>Retours d’expérience</h2>
          </div>
          <div className="row g-4">
            {content.testimonials.map((t) => (
              <div className="col-md-6 col-lg-4" key={t.id}>
                <div className="premium-card h-100 testimonial-card">
                  <i className="bi bi-quote quote-icon" />
                  <p className="quote-text">"{t.quote}"</p>
                  <div className="mt-auto">
                    <p className="author-name">{t.author}</p>
                    {t.position && <p className="author-role">{t.position}</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
          {content.testimonials.length === 0 && (
            <p className="testimonial-empty">Les témoignages publiés apparaîtront ici.</p>
          )}
          <div className="testimonial-submit-wrap">
            <div className="testimonial-submit-heading">
              <span className="section-label">Votre expérience</span>
              <h3>Vous avez travaillé avec moi ?</h3>
              <p>Partagez votre expérience.</p>
              <button
                className="btn btn-premium"
                type="button"
                onClick={() => {
                  setTestimonialFeedback({ type: '', text: '' });
                  setTestimonialModalOpen(true);
                }}
              >
                <i className="bi bi-chat-square-text me-2" />Ajouter un commentaire
              </button>
            </div>
          </div>
          {testimonialModalOpen && (
            <div
              className="testimonial-modal-backdrop"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget && !testimonialSubmitting) setTestimonialModalOpen(false);
              }}
            >
              <section
                className="testimonial-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="testimonial-modal-title"
              >
                <button
                  type="button"
                  className="testimonial-modal-close"
                  aria-label="Fermer le formulaire"
                  onClick={() => setTestimonialModalOpen(false)}
                  disabled={testimonialSubmitting}
                >
                  <i className="bi bi-x-lg" />
                </button>
                <span className="section-label">Votre expérience</span>
                <h3 id="testimonial-modal-title">Ajouter un commentaire</h3>
                <p className="testimonial-modal-intro">Votre témoignage sera publié</p>
                <form className="testimonial-form" onSubmit={handleTestimonialSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="testimonial-name">Votre nom</label>
                      <input
                        id="testimonial-name"
                        ref={testimonialNameRef}
                        className="form-control premium-input"
                        value={testimonialDraft.name}
                        onChange={(event) => setTestimonialDraft({ ...testimonialDraft, name: event.target.value })}
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="testimonial-position">Fonction ou entreprise <span>(facultatif)</span></label>
                      <input
                        id="testimonial-position"
                        className="form-control premium-input"
                        value={testimonialDraft.position}
                        onChange={(event) => setTestimonialDraft({ ...testimonialDraft, position: event.target.value })}
                        maxLength={120}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="testimonial-quote">Votre témoignage</label>
                      <textarea
                        id="testimonial-quote"
                        className="form-control premium-input"
                        rows="4"
                        value={testimonialDraft.quote}
                        onChange={(event) => setTestimonialDraft({ ...testimonialDraft, quote: event.target.value })}
                        minLength={10}
                        maxLength={1200}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="testimonial-consent">
                        <input
                          type="checkbox"
                          checked={testimonialDraft.consent}
                          onChange={(event) => setTestimonialDraft({ ...testimonialDraft, consent: event.target.checked })}
                          required
                        />
                        <span>J’accepte que mon témoignage et mon nom soient publiés.</span>
                      </label>
                    </div>
                    {testimonialFeedback.text && (
                      <div className="col-12">
                        <p className={`testimonial-feedback testimonial-feedback--${testimonialFeedback.type}`} role={testimonialFeedback.type === 'error' ? 'alert' : 'status'}>
                          {testimonialFeedback.text}
                        </p>
                      </div>
                    )}
                    <div className="col-12">
                      <button className="btn btn-premium" type="submit" disabled={testimonialSubmitting}>
                        {testimonialSubmitting ? 'Envoi…' : 'Envoyer mon témoignage'}
                      </button>
                    </div>
                  </div>
                </form>
              </section>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section-pad">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 text-center mb-5">
              <span className="section-label" data-reveal>Contact</span>
              <h2 className="section-title" data-reveal>Parlons de votre projet</h2>
              <p className="contact-lead" data-reveal>
                Que vous ayez besoin d'une application web ou d'un site internet, je suis là pour vous aider à concrétiser votre idée. Contactez-moi et je vous répondrai sous 24 heures.
              </p>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <form className="premium-form" onSubmit={handleContactSubmit} data-reveal>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label">Votre nom</label>
                    <input name="name" type="text" className="form-control premium-input" placeholder="Comment vous appelez-vous ?" required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Votre besoin</label>
                    <select name="service" className="form-select premium-input" defaultValue="" required>
                      <option value="" disabled>Choisissez un service</option>
                      <option>Application web</option>
                      <option>Application mobile</option>
                      <option>Logo</option>
                      <option>CV</option>
                      <option>Automatisation</option>
                      <option>Intelligence artificielle (IA)</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label className="form-label">Décrivez votre projet</label>
                    <textarea name="description" rows="5" className="form-control premium-input" placeholder="Parlez-moi de votre idée, de vos besoins et de vos délais…" required />
                  </div>
                  <div className="col-12 text-center">
                    <button type="submit" className="btn btn-premium btn-lg px-5">
                      Envoyer sur WhatsApp <i className="bi bi-whatsapp ms-2" />
                    </button>
                  </div>
                </div>
              </form>
              <div className="text-center mt-4" data-reveal>
                <a href="mailto:wadoudramanou5@gmail.com" className="mail-link">
                  <i className="bi bi-envelope me-2" />Ecrivez-moi
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="showcase-footer">
        <nav className="showcase-footer-links" aria-label="Pied de page">
          <a href="#apropos">À propos</a>
          <a href="#projets">Projets</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="showcase-footer-icons">
          <a href="mailto:wadoudramanou5@gmail.com" aria-label="E-mail"><i className="bi bi-envelope" /></a>
          <a href="https://wa.me/0197249886" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i className="bi bi-whatsapp" /></a>
        </div>
        <p>© {new Date().getFullYear()} Wadoud.Dev — Tous droits réservés.</p>
      </footer>
    </>
  );
}

export default App;