import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import hero from './assets/jj.jpeg';
import project1 from './assets/projet.png';
import project2 from './assets/blog.png';
import './App.css';

gsap.registerPlugin(ScrollTrigger);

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
  { name: 'Application web', description: 'Conception et développement d\'applications web modernes pour digitaliser votre entreprise. Je vous permet de quitter le papier et de passer au numérique.' },
  { name: 'Développement mobile', description: 'Applications mobiles pour iOS et Android.' },
  { name: 'UI/UX Design', description: 'Conception d\'interfaces utilisateur intuitives.' },
  { name: 'SEO', description: 'Optimisation pour les moteurs de recherche.' },
];

const testimonials = [
  { quote: 'Wadoud est un développeur exceptionnel. Son travail a transformé notre entreprise.', author: 'John Doe', position: 'CEO, TechCorp' },
  { quote: 'Grâce à Wadoud, notre application est devenue un succès. Son expertise est inestimable.', author: 'Jane Smith', position: 'CTO, Innovatech' },
  { quote: 'Wadoud a dépassé nos attentes. Son professionnalisme et sa créativité sont remarquables.', author: 'Alice Johnson', position: 'Product Manager, WebSolutions' },
];

const projects = [
  {
    name: 'Beauty-shop',
    category: 'Boutique en ligne',
    description: 'Beauty Shop — Boutique en ligne conçue pour aider un petit commerce de cosmétiques à exister sur le web et à toucher des clients au-delà de sa boutique physique. Elle résout le problème du manque de visibilité et de la difficulté de contact pour les petits vendeurs, en offrant une vitrine simple où les clients peuvent découvrir les produits et commander directement, sans démarche compliquée.',
    image: project1,
    link: 'https://beauty-shop-mauve.vercel.app'
  },
  {
    name: 'BlogSphere',
    category: 'Blog communautaire',
    description: 'BlogSphere — Plateforme de blog en ligne qui répond au besoin de partager facilement des idées et des connaissances avec une communauté, sans avoir à gérer soi-même un site complexe. Elle permet à n\'importe quel utilisateur de créer un compte, de rédiger et publier ses propres articles, et de s\'interagir avec d\'autres blogueurs — offrant ainsi un espace d\'expression accessible à tous, du débutant au blogueur confirmé.',
    image: project2,
    link: 'https://blog-a0yr.onrender.com/'
  },
  {
    name: 'FlowDesk',
    type: 'Concept fictif',
    category: 'Application web',
    description: 'Concept fictif de tableau de bord pour aider une petite équipe à suivre ses tâches, ses clients et ses indicateurs au même endroit.',
    art: 'dashboard',
  },
  {
    name: 'MoveCare',
    type: 'Concept fictif',
    category: 'Application mobile',
    description: 'Concept fictif d’application mobile pour réserver des séances, suivre ses rendez-vous et échanger avec un professionnel.',
    art: 'mobile',
  },
  {
    name: 'Naya Studio',
    type: 'Concept fictif',
    category: 'Identité visuelle',
    description: 'Concept fictif d’identité visuelle et de vitrine web pour une marque créative qui souhaite présenter ses services avec élégance.',
    art: 'identity',
  },
];

function ProjectArtwork({ type }) {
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

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Refs pour les animations GSAP
  const heroTitleRef = useRef(null);
  const heroTextRef = useRef(null);
  const heroButtonsRef = useRef(null);
  const navbarRef = useRef(null);
  const projectsTrackRef = useRef(null);
  const projectViewportRef = useRef(null);
  const projectStageRef = useRef(null);
  const projectScrollTriggerRef = useRef(null);
  const projectSnapPointsRef = useRef(null);

  const navigateProject = (direction) => {
    const viewport = projectViewportRef.current;
    const track = projectsTrackRef.current;
    if (window.matchMedia('(max-width: 760px)').matches && viewport && track) {
      const cards = Array.from(track.children);
      if (!cards.length) return;

      const firstCardOffset = cards[0].offsetLeft;
      const currentIndex = cards.reduce(
        (closestIndex, card, index) => (
          Math.abs(card.offsetLeft - firstCardOffset - viewport.scrollLeft)
            < Math.abs(cards[closestIndex].offsetLeft - firstCardOffset - viewport.scrollLeft)
            ? index
            : closestIndex
        ),
        0
      );
      const targetIndex = Math.max(0, Math.min(cards.length - 1, currentIndex + direction));

      viewport.scrollTo({
        left: cards[targetIndex].offsetLeft - firstCardOffset,
        behavior: 'smooth',
      });
      return;
    }

    const scrollTrigger = projectScrollTriggerRef.current;
    const snapPoints = projectSnapPointsRef.current?.();
    if (!scrollTrigger || !snapPoints?.length) return;

    const currentIndex = snapPoints.reduce(
      (closestIndex, point, index) => (
        Math.abs(point - scrollTrigger.progress) < Math.abs(snapPoints[closestIndex] - scrollTrigger.progress)
          ? index
          : closestIndex
      ),
      0
    );
    const targetIndex = Math.max(0, Math.min(snapPoints.length - 1, currentIndex + direction));
    if (targetIndex === currentIndex) return;

    window.scrollTo({
      top: scrollTrigger.start + snapPoints[targetIndex] * (scrollTrigger.end - scrollTrigger.start),
      behavior: 'smooth',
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

  // 🔹 Préchargement réel des images + progression fluide
  useEffect(() => {
    const imagesToPreload = [hero, project1, project2];
    const totalSteps = imagesToPreload.length + 2; // +2 pour les fonts / rendu
    let completed = 0;

    const updateProgress = () => {
      completed++;
      const percent = Math.min((completed / totalSteps) * 100, 100);
      setProgress(percent);
      if (completed >= totalSteps) {
        setTimeout(() => setFadeOut(true), 300);
        setTimeout(() => setLoading(false), 900);
      }
    };

    // Précharger les images
    imagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = updateProgress;
      img.onerror = updateProgress;
    });

    // Délais artificiels pour un rendu fluide (fonts, DOM)
    setTimeout(updateProgress, 400);
    setTimeout(updateProgress, 800);

    // Sécurité : forcer la fin après 4s max
    const safety = setTimeout(() => {
      setProgress(100);
      setFadeOut(true);
      setTimeout(() => setLoading(false), 600);
    }, 4000);

    return () => clearTimeout(safety);
  }, []);

  // 🔹 Empêcher le scroll pendant le chargement ou quand le menu mobile est ouvert
  useEffect(() => {
    document.body.style.overflow = (loading || menuOpen) ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [loading, menuOpen]);

  // 🔹 Fermer le menu mobile automatiquement si on repasse en desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 760) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 🔹 Animation d'entrée GSAP (navbar + hero) au chargement de la page
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(navbarRef.current, {
        y: -60,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          heroTitleRef.current,
          { y: 40, opacity: 0, duration: 0.8 },
          '-=0.3'
        )
        .from(
          heroTextRef.current,
          { y: 30, opacity: 0, duration: 0.7 },
          '-=0.5'
        )
        .from(
          heroButtonsRef.current,
          { y: 20, opacity: 0, duration: 0.6 },
          '-=0.4'
        );
    });

    return () => ctx.revert();
  }, [loading]);

  // 🔹 Animations au scroll avec GSAP ScrollTrigger (remplace l'IntersectionObserver)
  useEffect(() => {
    if (loading) return;

    const projectScrollMedia = gsap.matchMedia();
    const ctx = gsap.context(() => {
      projectScrollMedia.add('(min-width: 761px) and (prefers-reduced-motion: no-preference)', () => {
        const section = projectStageRef.current;
        const viewport = section?.querySelector('.project-viewport');
        const track = projectsTrackRef.current;
        if (!section || !viewport || !track) return;

        const getScrollDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        if (getScrollDistance() === 0) return;
        const getSnapPoints = () => {
          const distance = getScrollDistance();
          const trackLeft = track.getBoundingClientRect().left;

          return Array.from(track.children, (card) => {
            const cardPosition = Math.max(0, card.getBoundingClientRect().left - trackLeft);
            return Math.min(cardPosition, distance) / distance;
          });
        };

        const tween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top+=70',
            end: () => `+=${getScrollDistance()}`,
            pin: true,
            scrub: 1,
            snap: {
              snapTo: (progress) => gsap.utils.snap(getSnapPoints(), progress),
              duration: { min: 0.2, max: 0.5 },
              delay: 0.1,
              ease: 'power1.inOut',
            },
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        projectScrollTriggerRef.current = tween.scrollTrigger;
        projectSnapPointsRef.current = getSnapPoints;

        return () => {
          tween.scrollTrigger?.kill();
          projectScrollTriggerRef.current = null;
          projectSnapPointsRef.current = null;
        };
      });

      // Titres de section : fondu + légère montée
      gsap.utils.toArray('.container h2').forEach((title) => {
        gsap.from(title, {
          y: 40,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Cartes (compétences, services, témoignages) : effet cascade
      gsap.utils
        .toArray('#competences, #services, #temoignages')
        .forEach((section) => {
          const cards = section.querySelectorAll('.card');
          if (!cards.length) return;
          gsap.from(cards, {
            y: 50,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          });
        });

      // Section Contact : fondu global
      gsap.from('#contact > *', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    // Ancres de navigation en scroll fluide
    const handleAnchorClick = (e) => {
      const link = e.currentTarget;
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const targetId = href.substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => link.addEventListener('click', handleAnchorClick));

    return () => {
      anchorLinks.forEach((link) => link.removeEventListener('click', handleAnchorClick));
      ctx.revert();
      projectScrollMedia.revert();
    };
  }, [loading]);

  // 🔹 ÉCRAN DE CHARGEMENT
  if (loading) {
    return (
      <div className={`loader-screen ${fadeOut ? 'fade-out' : ''}`}>
        <div className="loader-content">
          <div className="loader-logo">
            Wadoud<span>.Dev</span>
          </div>

          <div className="loader-bar">
            <div
              className="loader-bar-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="loader-percent">{Math.round(progress)}%</div>

          <div className="loader-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <a className="whatsapp-float" href="https://wa.me/0197249886" target="_blank" rel="noopener noreferrer" aria-label="Contacter Wadoud sur WhatsApp" title="Discuter sur WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path d="M16.02 3.2a12.57 12.57 0 0 0-10.7 19.18L3.6 28.4l6.17-1.62A12.58 12.58 0 1 0 16.02 3.2Zm0 22.9c-1.89 0-3.75-.5-5.38-1.46l-.39-.23-3.67.96.98-3.58-.25-.4a10.32 10.32 0 1 1 8.71 4.71Zm5.67-7.73c-.31-.16-1.83-.9-2.11-1-.28-.1-.49-.16-.7.16-.2.31-.8 1-.98 1.2-.18.2-.36.23-.67.07-.31-.16-1.3-.48-2.47-1.52-.91-.81-1.53-1.82-1.71-2.13-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.16-.18.21-.31.31-.52.1-.2.05-.38-.03-.54-.08-.15-.7-1.67-.96-2.29-.25-.59-.5-.51-.7-.52h-.6c-.21 0-.54.08-.82.38-.28.31-1.08 1.05-1.08 2.57s1.1 2.98 1.26 3.19c.15.2 2.16 3.3 5.24 4.63.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.83-.75 2.08-1.48.26-.72.26-1.34.18-1.47-.08-.13-.28-.21-.59-.36Z" />
        </svg>
        
      </a>
      {/* Navbar */}
      <nav className={`navbar ${menuOpen ? 'menu-open' : ''}`} ref={navbarRef}>
        <span className="logo">Wadoud.Dev</span>

        <div className="nav-links">
          <a href="#accueil">Accueil</a>
          <a href="#competences">Compétences</a>
          <a href="#services">Services</a>
          <a href="#projets">Projets</a>
          <a href="#contact">Contact</a>
        </div>

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="mobile-menu" aria-hidden={!menuOpen}>
          <a href="#accueil" onClick={() => setMenuOpen(false)}>Accueil</a>
          <a href="#competences" onClick={() => setMenuOpen(false)}>Compétences</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#projets" onClick={() => setMenuOpen(false)}>Projets</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </div>
      </nav>

      <div className="hero-skills-scene">
        <div className="hero-scene-backdrop" aria-hidden="true">
          <img src={hero} alt="" />
        </div>
        {/* Accueil */}
        <section id="accueil" className="container">
          <div className="left-column">
            <h1 ref={heroTitleRef}>Développeur <br /> fullstack</h1>
            <p ref={heroTextRef}>
              Je conçois des applications <em>web</em> élégantes et fonctionnelles pour lancer votre entreprise.
            </p>
            <p>Développeur fullstack passionné par la création d'expériences numériques exceptionnelles.</p>
            <div className="button-container" ref={heroButtonsRef}>
              <a href="#projets">Voir mes projets</a>
              <a href="#contact">Me contacter</a>
            </div>
          </div>
        </section>

        <section id="competences" className="container">
          <span className="section-label">Mon environnement de travail</span>
          <h2>Langages et outils</h2>
          <div className="marquee-wrapper">
            <div className="marquee-track">
              {[...technologies, ...technologies].map((tech, index) => (
                <div className="card" key={`${tech.name}-${index}`}>
                  <img src={tech.image} alt="" />
                  <p>{tech.name}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Services */}
      <section id="services" className="container">
        <h2>Services</h2>
        <div className="services">
          {services.map((service, index) => (
            <div className="card" key={index}>
              <h3>{service.name}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Témoignages */}
      <section id="temoignages" className="container">
        <h2>Ce qu'ils disent de moi</h2>
        <div className="testimonials">
          {testimonials.map((testimonial, index) => (
            <div className="card" key={index}>
              <p>"{testimonial.quote}"</p>
              <p>- {testimonial.author}</p>
              <p>{testimonial.position}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="container" ref={projectStageRef}>
        <div className="projects-heading">
          <span className="section-label">Portfolio sélectionné</span>
          <h2>Réalisations & concepts</h2>
        </div>
        <div className="project-carousel">
          <div className="project-controls" aria-label="Navigation des projets">
            <button type="button" onClick={() => navigateProject(-1)} aria-label="Projet précédent">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M19 12H5m0 0 7 7m-7-7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button type="button" onClick={() => navigateProject(1)} aria-label="Projet suivant">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m0 0-7-7m7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className="project-viewport" ref={projectViewportRef} role="region" aria-label="Projets, défilement horizontal" tabIndex="0">
            <div className="project-image" ref={projectsTrackRef}>
              {projects.map((project, index) => (
                <article className="card project-card" key={project.name}>
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                  <div className={`project-media ${project.art ? 'project-media--concept' : ''}`}>
                    {project.image ? <img src={project.image} alt={project.name} /> : <ProjectArtwork type={project.art} />}
                    {project.type && <span className="project-badge">{project.type}</span>}
                  </div>
                  <div className="project-content">
                    <span className="project-category">{project.category}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                        <span>Voir le projet</span>
                        <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 15L15 5M15 5H7M15 5V13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </a>
                    ) : <span className="project-link project-link-static">Présentation de concept</span>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container">
        <h2>Parlons de votre projet</h2>
        <p>
          Que vous ayez besoin d'une application web ou d'un site internet, je suis là pour vous aider à concrétiser votre idée.
          Contactez-moi et je vous répondrai sous 24 heures.
        </p>
        <form className="contact-form" onSubmit={handleContactSubmit}>
          <label>
            Votre nom
            <input name="name" type="text" autoComplete="name" placeholder="Comment vous appelez-vous ?" required />
          </label>
          <label>
            Votre besoin
            <select name="service" defaultValue="" required>
              <option value="" disabled>Choisissez un service</option>
              <option value="Application web">Application web</option>
              <option value="Application mobile">Application mobile</option>
              <option value="Logo">Logo</option>
              <option value="CV">CV</option>
              <option value="Automatisation">Automatisation</option>
              <option value="Intelligence artificielle">Intelligence artificielle (IA)</option>
            </select>
          </label>
          <label className="contact-message-field">
            Décrivez votre projet
            <textarea name="description" rows="5" placeholder="Parlez-moi de votre idée, de vos besoins et de vos délais…" required />
          </label>
          <button className="contact-submit" type="submit">
            Envoyer sur WhatsApp
            <span aria-hidden="true">↗</span>
          </button>
        </form>
        <div className="contact-links">
          <a href="mailto:wadoudramanou5@gmail.com">wadoudramanou5@gmail.com</a>
        </div>
        <hr />
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 Wadoud.Dev. Tous droits réservés.</p>
      </footer>
    </>
  );
}

export default App;
