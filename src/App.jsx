import { useEffect, useRef, useState } from 'react';
import hero from './assets/jj.jpeg';
import project1 from './assets/projet.png';
import project2 from './assets/blog.png';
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

const projects = [
  {
    name: 'Beauty-shop',
    category: 'Boutique en ligne',
    description: "Beauty Shop — Boutique en ligne conçue pour aider un petit commerce de cosmétiques à exister sur le web et à toucher des clients au-delà de sa boutique physique. Elle résout le problème du manque de visibilité et de la difficulté de contact pour les petits vendeurs, en offrant une vitrine simple où les clients peuvent découvrir les produits et commander directement, sans démarche compliquée.",
    image: project1,
    link: 'https://beauty-shop-mauve.vercel.app'
  },
  {
    name: 'BlogSphere',
    category: 'Blog communautaire',
    description: "BlogSphere — Plateforme de blog en ligne qui répond au besoin de partager facilement des idées et des connaissances avec une communauté, sans avoir à gérer soi-même un site complexe. Elle permet à n'importe quel utilisateur de créer un compte, de rédiger et publier ses propres articles, et de s'interagir avec d'autres blogueurs — offrant ainsi un espace d'expression accessible à tous, du débutant au blogueur confirmé.",
    image: project2,
    link: 'https://blog-a0yr.onrender.com/'
  },
  {
    name: 'FlowDesk',
    type: 'Concept fictif',
    category: 'Application web',
    description: "Concept fictif de tableau de bord pour aider une petite équipe à suivre ses tâches, ses clients et ses indicateurs au même endroit.",
    art: 'dashboard',
  },
  {
    name: 'MoveCare',
    type: 'Concept fictif',
    category: 'Application mobile',
    description: "Concept fictif d'application mobile pour réserver des séances, suivre ses rendez-vous et échanger avec un professionnel.",
    art: 'mobile',
  },
  {
    name: 'Naya Studio',
    type: 'Concept fictif',
    category: 'Identité visuelle',
    description: "Concept fictif d'identité visuelle et de vitrine web pour une marque créative qui souhaite présenter ses services avec élégance.",
    art: 'identity',
  },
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
  projects: projects.map((project, index) => ({
    ...project,
    id: `initial-${index}`,
    slug: project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    sortOrder: index,
  })),
};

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

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
          projects: data.projects.map((project) => ({
            ...project,
            image: project.image || projects.find((fallback) => fallback.name === project.name)?.image || '',
          })),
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
    const imagesToPreload = [hero, project1, project2];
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
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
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
          <div className="loader-logo">Wadoud<span>.Dev</span></div>
          <div className="loader-bar"><div className="loader-bar-fill" style={{ width: `${progress}%` }} /></div>
          <div className="loader-percent">{Math.round(progress)}%</div>
        </div>
      </div>
    );
  }

  return (
    <>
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

      <nav className={`navbar navbar-expand-lg fixed-top ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container-fluid px-4 px-lg-5">
          <a className="navbar-brand logo" href="#accueil"><Logo settings={content.settings} /></a>
          <button className="navbar-toggler border-0 shadow-none" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} fs-3`} />
          </button>
          <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
              <li className="nav-item"><a className="nav-link" href="#accueil" onClick={() => setMenuOpen(false)}>Accueil</a></li>
              <li className="nav-item"><a className="nav-link" href="#competences" onClick={() => setMenuOpen(false)}>Compétences</a></li>
              <li className="nav-item"><a className="nav-link" href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#projets" onClick={() => setMenuOpen(false)}>Projets</a></li>
              <li className="nav-item ms-lg-3"><a className="btn btn-premium" href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section id="accueil" className="hero-section">
        <div className="hero-backdrop" aria-hidden="true"><img src={content.settings.heroImage || hero} alt="" /></div>
        <div className="container position-relative">
          <div className="row align-items-center min-vh-100 hero-row">
            <div className="col-lg-7">
              <h1 className="hero-title mb-4" data-reveal>
                Développeur<br />
                <span className="gradient-text">fullstack</span>
              </h1>
              <p className="hero-lead mb-3" data-reveal>
                Je conçois des applications <em>web</em> élégantes et fonctionnelles pour lancer votre entreprise.
              </p>
              <p className="hero-sub mb-5" data-reveal>
                Développeur fullstack passionné par la création d'expériences numériques exceptionnelles.
              </p>
              <div className="d-flex flex-wrap gap-3" data-reveal>
                <a href="#projets" className="btn btn-premium btn-lg">
                  Voir mes projets <i className="bi bi-arrow-down-right ms-2" />
                </a>
                <a href="#contact" className="btn btn-ghost btn-lg">
                  Me contacter
                </a>
              </div>
            </div>
            <div className="col-lg-5 hero-portrait-column" data-reveal>
              <div className="hero-portrait">
                <img src={content.settings.heroImage || hero} alt="Portrait de Wadoud, développeur fullstack" />
                <span>Wadoud · Développeur fullstack</span>
              </div>
            </div>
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

      {/* TÉMOIGNAGES */}
      <section id="temoignages" className="section-pad">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label" data-reveal>Ils m'ont fait confiance</span>
            <h2 className="section-title" data-reveal>Ce qu'ils disent de moi</h2>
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

      {/* PROJETS */}
      <section id="projets" className="section-pad">
        <div className="container">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3">
            <div>
              <span className="section-label" data-reveal>Portfolio sélectionné</span>
              <h2 className="section-title mb-0" data-reveal>Réalisations & concepts</h2>
            </div>
            <div className="d-flex gap-2" data-reveal>
              <button className="btn btn-ghost btn-icon" onClick={() => navigateProject(-1)} aria-label="Précédent">
                <i className="bi bi-arrow-left" />
              </button>
              <button className="btn btn-ghost btn-icon" onClick={() => navigateProject(1)} aria-label="Suivant">
                <i className="bi bi-arrow-right" />
              </button>
            </div>
          </div>

          <div className="project-viewport" ref={projectViewportRef} tabIndex="0">
            <div className="project-track" ref={projectsTrackRef}>
              {content.projects.map((project, index) => (
                <article className="project-card" key={project.id} data-reveal>
                  <div className="project-media">
                    {project.image ? <img src={project.image} alt={project.name} /> : <ProjectArtwork type={project.art} />}
                    {project.type && <span className="project-badge">{project.type}</span>}
                  </div>
                  <div className="project-body">
                    <span className="project-cat">{String(index + 1).padStart(2, '0')} — {project.category}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                        Voir le projet <i className="bi bi-arrow-up-right" />
                      </a>
                    ) : (
                      <span className="project-link disabled">Présentation de concept</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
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

      <footer className="footer-premium">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <span className="logo"><Logo settings={content.settings} /></span>
          <p className="mb-0">© 2024 Wadoud.Dev — Tous droits réservés.</p>
        </div>
      </footer>
    </>
  );
}

export default App;