import { useEffect, useState } from 'react';
import { ProjectArtwork } from './App.jsx';
import project1 from './assets/projet.png';
import project2 from './assets/blog.png';
import './Admin.css';

const projectImageFallbacks = {
  'Beauty-shop': project1,
  BlogSphere: project2,
};

const emptyProject = {
  name: '',
  category: '',
  description: '',
  link: '',
  image: '',
  type: '',
  art: '',
};

const emptyService = {
  name: '',
  description: '',
  icon: 'bi-code-slash',
};

async function request(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', ...options });
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data?.error || `Erreur ${response.status}`);
  return data;
}

function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [password, setPassword] = useState('');
  const [content, setContent] = useState({ settings: {}, skills: [], services: [], projects: [], testimonials: [] });
  const [tab, setTab] = useState('projects');
  const [projectDraft, setProjectDraft] = useState(emptyProject);
  const [editingProject, setEditingProject] = useState(null);
  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillDraft, setSkillDraft] = useState({ name: '', image: '' });
  const [editingSkill, setEditingSkill] = useState(null);
  const [skillFormOpen, setSkillFormOpen] = useState(false);
  const [serviceDraft, setServiceDraft] = useState(emptyService);
  const [editingService, setEditingService] = useState(null);
  const [serviceFormOpen, setServiceFormOpen] = useState(false);
  const [settingsDraft, setSettingsDraft] = useState({});
  const [identityFormOpen, setIdentityFormOpen] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  const loadContent = async () => {
    const [data, moderationData] = await Promise.all([
      request('/api/content'),
      request('/api/admin/testimonials'),
    ]);
    setContent({
      ...data,
      services: Array.isArray(data.services) ? data.services : [],
      testimonials: moderationData.testimonials,
    });
    setSettingsDraft(data.settings);
  };

  useEffect(() => {
    let active = true;
    request('/api/admin/session')
      .then(async (data) => {
        if (!active || !data.authenticated) return;
        await loadContent();
        if (active) setAuthenticated(true);
      })
      .catch((requestError) => {
        if (active) setError(`Backend indisponible : ${requestError.message}`);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!selectedProject && !projectFormOpen && !skillFormOpen && !serviceFormOpen && !identityFormOpen && !deleteConfirmation) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (deleteConfirmation) {
          setDeleteConfirmation(null);
          setDeleteError('');
          return;
        }
        setSelectedProject(null);
        if (projectFormOpen) {
          setProjectFormOpen(false);
          setEditingProject(null);
          setProjectDraft(emptyProject);
        }
        if (skillFormOpen) {
          setSkillFormOpen(false);
          setEditingSkill(null);
          setSkillDraft({ name: '', image: '' });
        }
        if (serviceFormOpen) {
          setServiceFormOpen(false);
          setEditingService(null);
          setServiceDraft(emptyService);
        }
        if (identityFormOpen) setIdentityFormOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject, projectFormOpen, skillFormOpen, serviceFormOpen, identityFormOpen, deleteConfirmation]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await request('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      await loadContent();
      setAuthenticated(true);
      setPassword('');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const uploadImage = async (file, onUpload) => {
    if (!file) return;
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      const result = await request('/api/admin/upload', { method: 'POST', body: formData });
      onUpload(result.url);
      setNotice('Image envoyée. Enregistre le formulaire pour appliquer la modification.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const saveSettings = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const result = await request('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsDraft),
      });
      setContent((current) => ({ ...current, settings: result.settings }));
      setSettingsDraft(result.settings);
      setIdentityFormOpen(false);
      setNotice('Identité du site enregistrée.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const saveProject = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      const result = await request(
        editingProject ? `/api/admin/projects/${editingProject}` : '/api/admin/projects',
        {
          method: editingProject ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(projectDraft),
        },
      );
      setProjectDraft(emptyProject);
      setEditingProject(null);
      setProjectFormOpen(false);
      await loadContent();
      setNotice(editingProject ? 'Projet modifié.' : 'Projet ajouté.');
      return result;
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const editProject = (project) => {
    setSelectedProject(null);
    setEditingProject(project.id);
    setProjectFormOpen(true);
    setProjectDraft({
      name: project.name,
      category: project.category,
      description: project.description,
      link: project.link || '',
      image: project.image || '',
      type: project.type || '',
      art: project.art || '',
    });
    setError('');
    setNotice('');
  };

  const createProject = () => {
    setSelectedProject(null);
    setEditingProject(null);
    setProjectDraft(emptyProject);
    setProjectFormOpen(true);
    setError('');
    setNotice('');
  };

  const cancelProjectForm = () => {
    setProjectFormOpen(false);
    setEditingProject(null);
    setProjectDraft(emptyProject);
  };

  const askDeleteConfirmation = (kind, item) => {
    setDeleteError('');
    setDeleteConfirmation({ kind, item });
  };

  const saveSkill = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await request(
        editingSkill ? `/api/admin/skills/${editingSkill}` : '/api/admin/skills',
        {
          method: editingSkill ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(skillDraft),
        },
      );
      setSkillDraft({ name: '', image: '' });
      setEditingSkill(null);
      setSkillFormOpen(false);
      await loadContent();
      setNotice(editingSkill ? 'Compétence modifiée.' : 'Compétence ajoutée.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const createSkill = () => {
    setEditingSkill(null);
    setSkillDraft({ name: '', image: '' });
    setSkillFormOpen(true);
    setError('');
    setNotice('');
  };

  const editSkill = (skill) => {
    setEditingSkill(skill.id);
    setSkillDraft({ name: skill.name, image: skill.image });
    setSkillFormOpen(true);
    setError('');
    setNotice('');
  };

  const cancelSkillForm = () => {
    setSkillFormOpen(false);
    setEditingSkill(null);
    setSkillDraft({ name: '', image: '' });
  };

  const saveService = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await request(
        editingService ? `/api/admin/services/${editingService}` : '/api/admin/services',
        {
          method: editingService ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(serviceDraft),
        },
      );
      setServiceFormOpen(false);
      setEditingService(null);
      setServiceDraft(emptyService);
      await loadContent();
      setNotice(editingService ? 'Service modifié.' : 'Service ajouté.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const createService = () => {
    setEditingService(null);
    setServiceDraft(emptyService);
    setServiceFormOpen(true);
    setError('');
    setNotice('');
  };

  const editService = (service) => {
    setEditingService(service.id);
    setServiceDraft({
      name: service.name,
      description: service.description,
      icon: service.icon || 'bi-code-slash',
    });
    setServiceFormOpen(true);
    setError('');
    setNotice('');
  };

  const confirmDelete = async () => {
    if (!deleteConfirmation || busy) return;
    const { kind, item } = deleteConfirmation;
    const endpoints = {
      project: `/api/admin/projects/${item.id}`,
      skill: `/api/admin/skills/${item.id}`,
      service: `/api/admin/services/${item.id}`,
      testimonial: `/api/admin/testimonials/${item.id}`,
    };
    setBusy(true);
    setDeleteError('');
    setNotice('');
    try {
      await request(endpoints[kind], { method: 'DELETE' });
      await loadContent();
      setDeleteConfirmation(null);
      setSelectedProject(null);
      if (kind === 'project' && editingProject === item.id) {
        cancelProjectForm();
      }
      if (kind === 'skill' && editingSkill === item.id) {
        setEditingSkill(null);
        setSkillFormOpen(false);
        setSkillDraft({ name: '', image: '' });
      }
      if (kind === 'service' && editingService === item.id) {
        setEditingService(null);
        setServiceFormOpen(false);
        setServiceDraft(emptyService);
      }
      setNotice(`${kind === 'project' ? 'Projet' : kind === 'skill' ? 'Compétence' : kind === 'service' ? 'Service' : 'Témoignage'} supprimé.`);
    } catch (requestError) {
      setDeleteError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const moderateTestimonial = async (testimonial, status) => {
    setBusy(true);
    setError('');
    setNotice('');
    try {
      await request(`/api/admin/testimonials/${testimonial.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      await loadContent();
      setNotice(status === 'approved' ? 'Témoignage approuvé et publié.' : 'Témoignage masqué.');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    setBusy(true);
    setError('');
    try {
      await request('/api/admin/logout', { method: 'POST' });
      setAuthenticated(false);
      setContent({ settings: {}, skills: [], services: [], projects: [] });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  };

  const setUploadedSetting = (key) => (url) => {
    setSettingsDraft((current) => ({ ...current, [key]: url }));
  };

  if (checkingSession) {
    return <main className="admin-login"><p>Vérification de la session…</p></main>;
  }

  if (!authenticated) {
    return (
      <main className="admin-login">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <a className="admin-back-link" href="/">← Retour au portfolio</a>
          <span className="admin-eyebrow">ESPACE PRIVÉ</span>
          <h1>Backoffice</h1>
          <p>Connecte-toi pour gérer le contenu de ton portfolio.</p>
          {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}
          <label htmlFor="admin-password">Mot de passe administrateur</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="admin-primary-button" type="submit" disabled={busy}>
            {busy ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-shell">
      <header className="admin-topbar">
        <a className="admin-back-link" href="/">← Voir le portfolio</a>
        <div><span className="admin-eyebrow">WADOUD.DEV</span><strong>Backoffice</strong></div>
        <button type="button" className="admin-secondary-button" onClick={logout} disabled={busy}>Déconnexion</button>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <span className="admin-eyebrow">CONTENU</span>
          {[
            ['projects', 'Projets', 'bi-grid-1x2'],
            ['skills', 'Compétences', 'bi-code-slash'],
            ['services', 'Services', 'bi-briefcase'],
            ['testimonials', 'Témoignages', 'bi-chat-quote'],
            ['identity', 'Logo & photo', 'bi-image'],
          ].map(([value, label, icon]) => (
            <button
              type="button"
              key={value}
              className={tab === value ? 'is-active' : ''}
              onClick={() => { setTab(value); setError(''); setNotice(''); }}
            >
              <i className={`bi ${icon}`} />{label}
            </button>
          ))}
        </aside>

        <section className="admin-content">
          {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}
          {notice && <div className="admin-alert admin-alert--success" role="status">{notice}</div>}

          {tab === 'projects' && (
            <div className="admin-columns">
              <section className="admin-card">
                <span className="admin-eyebrow">NOUVEAU</span>
                <h1>Gérer les projets</h1>
                <p>Ajoute un projet à ton portfolio. Tu peux modifier les projets existants en sélectionnant leur carte.</p>
                <button className="admin-primary-button admin-section-action" type="button" onClick={createProject}>
                <i className="bi bi-plus-lg me-2" />Ajouter un projet
                </button>
              </section>
              <section className="admin-card">
                <span className="admin-eyebrow">{content.projects.length} ÉLÉMENTS</span>
                <h2>Projets publiés</h2>
                <p className="admin-project-hint">Sélectionne un projet pour afficher ses informations.</p>
                <div className="admin-project-grid">
                  {content.projects.map((project) => (
                    <button
                      type="button"
                      className="admin-project-card"
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Afficher les détails de ${project.name}`}
                    >
                      <span className="admin-project-thumbnail">
                        {project.image || projectImageFallbacks[project.name]
                          ? <img src={project.image || projectImageFallbacks[project.name]} alt="" />
                          : project.art
                            ? <span className="admin-art-preview"><ProjectArtwork type={project.art} /></span>
                            : <span className="admin-item-placeholder"><i className="bi bi-window" /></span>}
                      </span>
                      <span className="admin-project-card-copy">
                        <strong>{project.name}</strong>
                        <small>{project.category}</small>
                      </span>
                      <i className="bi bi-arrow-up-right admin-project-open" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </section>
            </div>
          )}

          {tab === 'skills' && (
            <div className="admin-columns">
              <section className="admin-card">
                <span className="admin-eyebrow">NOUVEAU</span>
                <h1>Gérer les compétences</h1>
                <p>Ajoute une technologie ou modifie une compétence existante depuis sa ligne.</p>
                <button className="admin-primary-button admin-section-action" type="button" onClick={createSkill}>
                  <i className="bi bi-plus-lg me-2" />Ajouter une compétence
                </button>
              </section>
              <section className="admin-card">
                <span className="admin-eyebrow">{content.skills.length} ÉLÉMENTS</span>
                <h2>Compétences publiées</h2>
                <div className="admin-item-list">
                  {content.skills.map((skill) => (
                    <article className="admin-item" key={skill.id}>
                      <img className="admin-skill-image" src={skill.image} alt="" />
                      <div><strong>{skill.name}</strong><small>Compétence</small></div>
                      <div className="admin-item-actions">
                        <button type="button" aria-label={`Modifier ${skill.name}`} onClick={() => editSkill(skill)}><i className="bi bi-pencil" /></button>
                        <button type="button" aria-label={`Supprimer ${skill.name}`} onClick={() => askDeleteConfirmation('skill', skill)}><i className="bi bi-trash3" /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {tab === 'services' && (
            <div className="admin-columns">
              <section className="admin-card">
                <span className="admin-eyebrow">NOUVEAU</span>
                <h1>Gérer les services</h1>
                
                <button className="admin-primary-button admin-section-action" type="button" onClick={createService}>
                  <i className="bi bi-plus-lg me-2" />Ajouter un service
                </button>
              </section>
              <section className="admin-card">
                <span className="admin-eyebrow">{content.services.length} ÉLÉMENTS</span>
                <h2>Services publiés</h2>
                <div className="admin-item-list">
                  {content.services.map((service) => (
                    <article className="admin-item" key={service.id}>
                      <div className="admin-service-icon"><i className={`bi ${service.icon || 'bi-code-slash'}`} /></div>
                      <div><strong>{service.name}</strong><small>{service.description}</small></div>
                      <div className="admin-item-actions">
                        <button type="button" aria-label={`Modifier ${service.name}`} onClick={() => editService(service)}><i className="bi bi-pencil" /></button>
                        <button type="button" aria-label={`Supprimer ${service.name}`} onClick={() => askDeleteConfirmation('service', service)}><i className="bi bi-trash3" /></button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </div>
          )}

          {tab === 'testimonials' && (
            <section className="admin-card">
              <span className="admin-eyebrow">
                {content.testimonials.filter((testimonial) => testimonial.status === 'pending').length} EN ATTENTE
              </span>
              <h1>Modérer les témoignages</h1>
              <p>Les témoignages ne sont visibles sur l’accueil qu’après approbation.</p>
              {content.testimonials.length === 0 ? (
                <p className="admin-empty-state">Aucun témoignage pour le moment.</p>
              ) : (
                <div className="admin-item-list">
                  {content.testimonials.map((testimonial) => (
                    <article className="admin-item admin-testimonial-item" key={testimonial.id}>
                      <div className="admin-testimonial-copy">
                        <div className="admin-testimonial-heading">
                          <strong>{testimonial.name}</strong>
                          <span className={`admin-status-badge admin-status-badge--${testimonial.status}`}>
                            {testimonial.status === 'pending' ? 'En attente' : testimonial.status === 'approved' ? 'Publié' : 'Refusé'}
                          </span>
                        </div>
                        {testimonial.position && <small>{testimonial.position}</small>}
                        <p>{testimonial.quote}</p>
                        <small>{new Date(testimonial.createdAt).toLocaleDateString('fr-FR')}</small>
                      </div>
                      <div className="admin-item-actions">
                        {testimonial.status !== 'approved' && (
                          <button
                            type="button"
                            aria-label={`Approuver le témoignage de ${testimonial.name}`}
                            title="Approuver et publier"
                            onClick={() => moderateTestimonial(testimonial, 'approved')}
                            disabled={busy}
                          ><i className="bi bi-check-lg" /></button>
                        )}
                        {testimonial.status === 'approved' && (
                          <button
                            type="button"
                            aria-label={`Masquer le témoignage de ${testimonial.name}`}
                            title="Masquer"
                            onClick={() => moderateTestimonial(testimonial, 'rejected')}
                            disabled={busy}
                          ><i className="bi bi-eye-slash" /></button>
                        )}
                        <button
                          type="button"
                          aria-label={`Supprimer le témoignage de ${testimonial.name}`}
                          onClick={() => askDeleteConfirmation('testimonial', { ...testimonial, name: testimonial.name })}
                        ><i className="bi bi-trash3" /></button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {tab === 'identity' && (
            <section className="admin-card admin-identity-card">
              <span className="admin-eyebrow">IDENTITÉ VISUELLE</span>
              <h1>Logo & photo du hero</h1>
              <p>Modifier le logo affiché dans l’en-tête et le pied de page, ainsi que la photo principale du hero.</p>
              <div className="admin-identity-summary">
                <div className="admin-logo-preview">
                  {settingsDraft.logoImage
                    ? <img src={settingsDraft.logoImage} alt="Logo actuel" />
                    : <strong>{settingsDraft.logoText || 'Wadoud'}<span>{settingsDraft.logoSuffix || '.Dev'}</span></strong>}
                </div>
                {settingsDraft.heroImage && <img className="admin-hero-preview" src={settingsDraft.heroImage} alt="Photo actuelle du hero" />}
              </div>
              <button className="admin-primary-button admin-section-action" type="button" onClick={() => {
                setSettingsDraft(content.settings);
                setIdentityFormOpen(true);
                setError('');
                setNotice('');
              }}>
                <i className="bi bi-pencil me-2" />Modifier le logo et la photo
              </button>
            </section>
          )}
        </section>
      </div>

      {selectedProject && (
        <div className="admin-project-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null);
        }}>
          <section className="admin-project-modal" role="dialog" aria-modal="true" aria-labelledby="admin-project-title">
            <button type="button" className="admin-project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Fermer les détails">
              <i className="bi bi-x-lg" />
            </button>
            <div className="admin-project-modal-media">
              {selectedProject.image || projectImageFallbacks[selectedProject.name]
                ? <img src={selectedProject.image || projectImageFallbacks[selectedProject.name]} alt={selectedProject.name} />
                : selectedProject.art
                  ? <span className="admin-art-preview"><ProjectArtwork type={selectedProject.art} /></span>
                  : <div className="admin-item-placeholder"><i className="bi bi-window" /></div>}
            </div>
            <div className="admin-project-modal-content">
              <span className="admin-eyebrow">{selectedProject.type || 'PROJET'} · {selectedProject.category}</span>
              <h2 id="admin-project-title">{selectedProject.name}</h2>
              <p>{selectedProject.description}</p>
              {selectedProject.link && (
                <a className="admin-project-link" href={selectedProject.link} target="_blank" rel="noopener noreferrer">
                  Ouvrir le projet <i className="bi bi-arrow-up-right" />
                </a>
              )}
              <div className="admin-form-actions">
                <button className="admin-primary-button" type="button" onClick={() => editProject(selectedProject)}>
                  <i className="bi bi-pencil me-2" />Modifier
                </button>
                <button className="admin-secondary-button" type="button" onClick={() => askDeleteConfirmation('project', selectedProject)}>
                  <i className="bi bi-trash3 me-2" />Supprimer
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {projectFormOpen && (
        <div className="admin-project-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) cancelProjectForm();
        }}>
          <section className="admin-project-edit-modal" role="dialog" aria-modal="true" aria-labelledby="admin-project-edit-title">
            <button type="button" className="admin-project-modal-close" onClick={cancelProjectForm} aria-label="Fermer le formulaire">
              <i className="bi bi-x-lg" />
            </button>
            <span className="admin-eyebrow">{editingProject ? 'MODIFICATION' : 'NOUVEAU PROJET'}</span>
            <h2 id="admin-project-edit-title">{editingProject ? 'Modifier le projet' : 'Ajouter un projet'}</h2>
            {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}
            {notice && <div className="admin-alert admin-alert--success" role="status">{notice}</div>}
            <form className="admin-form" onSubmit={saveProject}>
              <label>Nom du projet<input value={projectDraft.name} onChange={(event) => setProjectDraft({ ...projectDraft, name: event.target.value })} required /></label>
              <label>Catégorie<input value={projectDraft.category} onChange={(event) => setProjectDraft({ ...projectDraft, category: event.target.value })} required /></label>
              <label>Description<textarea rows="5" value={projectDraft.description} onChange={(event) => setProjectDraft({ ...projectDraft, description: event.target.value })} required /></label>
              <label>Lien du projet<input type="url" value={projectDraft.link} onChange={(event) => setProjectDraft({ ...projectDraft, link: event.target.value })} placeholder="https://" /></label>
              <label>Image du projet
                <input type="url" value={projectDraft.image} onChange={(event) => setProjectDraft({ ...projectDraft, image: event.target.value })} placeholder="URL d’image ou importer ci-dessous" />
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => uploadImage(event.target.files?.[0], (url) => setProjectDraft((current) => ({ ...current, image: url })))} />
              </label>
              <label>Badge (facultatif)<input value={projectDraft.type} onChange={(event) => setProjectDraft({ ...projectDraft, type: event.target.value })} placeholder="Ex. Concept fictif" /></label>
              <label>Aperçu illustré si aucune image
                <select value={projectDraft.art} onChange={(event) => setProjectDraft({ ...projectDraft, art: event.target.value })}>
                  <option value="">Aucun</option>
                  <option value="dashboard">Tableau de bord</option>
                  <option value="mobile">Application mobile</option>
                  <option value="identity">Identité visuelle</option>
                </select>
              </label>
              <div className="admin-form-actions">
                <button className="admin-primary-button" type="submit" disabled={busy}>{busy ? 'Enregistrement…' : editingProject ? 'Enregistrer les modifications' : 'Ajouter le projet'}</button>
                <button className="admin-secondary-button" type="button" onClick={cancelProjectForm} disabled={busy}>Annuler</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {skillFormOpen && (
        <div className="admin-project-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) cancelSkillForm();
        }}>
          <section className="admin-project-edit-modal" role="dialog" aria-modal="true" aria-labelledby="admin-skill-edit-title">
            <button type="button" className="admin-project-modal-close" onClick={cancelSkillForm} aria-label="Fermer le formulaire">
              <i className="bi bi-x-lg" />
            </button>
            <span className="admin-eyebrow">{editingSkill ? 'MODIFICATION' : 'NOUVELLE COMPÉTENCE'}</span>
            <h2 id="admin-skill-edit-title">{editingSkill ? 'Modifier la compétence' : 'Ajouter une compétence'}</h2>
            {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}
            {notice && <div className="admin-alert admin-alert--success" role="status">{notice}</div>}
            <form className="admin-form" onSubmit={saveSkill}>
              <label>Nom<input value={skillDraft.name} onChange={(event) => setSkillDraft({ ...skillDraft, name: event.target.value })} required /></label>
              <label>URL de l’icône<input type="url" value={skillDraft.image} onChange={(event) => setSkillDraft({ ...skillDraft, image: event.target.value })} placeholder="https://" required /></label>
              <label>Ou importer une icône
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => uploadImage(event.target.files?.[0], (url) => setSkillDraft((current) => ({ ...current, image: url })))} />
              </label>
              <div className="admin-form-actions">
                <button className="admin-primary-button" type="submit" disabled={busy}>{busy ? 'Enregistrement…' : editingSkill ? 'Enregistrer les modifications' : 'Ajouter la compétence'}</button>
                <button className="admin-secondary-button" type="button" onClick={cancelSkillForm} disabled={busy}>Annuler</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {serviceFormOpen && (
        <div className="admin-project-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            setServiceFormOpen(false);
            setEditingService(null);
            setServiceDraft(emptyService);
          }
        }}>
          <section className="admin-project-edit-modal" role="dialog" aria-modal="true" aria-labelledby="admin-service-edit-title">
            <button type="button" className="admin-project-modal-close" onClick={() => {
              setServiceFormOpen(false);
              setEditingService(null);
              setServiceDraft(emptyService);
            }} aria-label="Fermer le formulaire">
              <i className="bi bi-x-lg" />
            </button>
            <span className="admin-eyebrow">{editingService ? 'MODIFICATION' : 'NOUVEAU SERVICE'}</span>
            <h2 id="admin-service-edit-title">{editingService ? 'Modifier le service' : 'Ajouter un service'}</h2>
            {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}
            {notice && <div className="admin-alert admin-alert--success" role="status">{notice}</div>}
            <form className="admin-form" onSubmit={saveService}>
              <label>Nom du service
                <input value={serviceDraft.name} onChange={(event) => setServiceDraft({ ...serviceDraft, name: event.target.value })} required />
              </label>
              <label>Description
                <textarea rows="5" value={serviceDraft.description} onChange={(event) => setServiceDraft({ ...serviceDraft, description: event.target.value })} required />
              </label>
              <label>Icône
                <select value={serviceDraft.icon} onChange={(event) => setServiceDraft({ ...serviceDraft, icon: event.target.value })}>
                  <option value="bi-code-slash">Développement web</option>
                  <option value="bi-phone">Application mobile</option>
                  <option value="bi-palette">Design</option>
                  <option value="bi-search">SEO / recherche</option>
                  <option value="bi-gear">Automatisation</option>
                  <option value="bi-stars">Intelligence artificielle</option>
                  <option value="bi-briefcase">Conseil</option>
                </select>
              </label>
              <div className="admin-form-actions">
                <button className="admin-primary-button" type="submit" disabled={busy}>
                  {busy ? 'Enregistrement…' : editingService ? 'Enregistrer les modifications' : 'Ajouter le service'}
                </button>
                <button className="admin-secondary-button" type="button" onClick={() => {
                  setServiceFormOpen(false);
                  setEditingService(null);
                  setServiceDraft(emptyService);
                }} disabled={busy}>Annuler</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {identityFormOpen && (
        <div className="admin-project-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIdentityFormOpen(false);
        }}>
          <section className="admin-project-edit-modal" role="dialog" aria-modal="true" aria-labelledby="admin-identity-edit-title">
            <button type="button" className="admin-project-modal-close" onClick={() => setIdentityFormOpen(false)} aria-label="Fermer le formulaire">
              <i className="bi bi-x-lg" />
            </button>
            <span className="admin-eyebrow">IDENTITÉ VISUELLE</span>
            <h2 id="admin-identity-edit-title">Modifier le logo et la photo</h2>
            {error && <div className="admin-alert admin-alert--error" role="alert">{error}</div>}
            {notice && <div className="admin-alert admin-alert--success" role="status">{notice}</div>}
            <form className="admin-form" onSubmit={saveSettings}>
              <div className="admin-logo-preview">
                {settingsDraft.logoImage
                  ? <img src={settingsDraft.logoImage} alt="Aperçu du logo" />
                  : <strong>{settingsDraft.logoText || 'Wadoud'}<span>{settingsDraft.logoSuffix || '.Dev'}</span></strong>}
              </div>
              <label>Nom du logo<input value={settingsDraft.logoText || ''} onChange={(event) => setSettingsDraft({ ...settingsDraft, logoText: event.target.value })} /></label>
              <label>Suffixe du logo<input value={settingsDraft.logoSuffix || ''} onChange={(event) => setSettingsDraft({ ...settingsDraft, logoSuffix: event.target.value })} placeholder=".Dev" /></label>
              <label>Importer une image de logo
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => uploadImage(event.target.files?.[0], setUploadedSetting('logoImage'))} />
              </label>
              {settingsDraft.logoImage && <button className="admin-secondary-button" type="button" onClick={() => setSettingsDraft({ ...settingsDraft, logoImage: '' })}>Utiliser le logo texte</button>}
              <hr />
              <label>Photo principale
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => uploadImage(event.target.files?.[0], setUploadedSetting('heroImage'))} />
              </label>
              {settingsDraft.heroImage && <img className="admin-hero-preview" src={settingsDraft.heroImage} alt="Aperçu de la photo principale" />}
              <div className="admin-form-actions">
                <button className="admin-primary-button" type="submit" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'}</button>
                <button className="admin-secondary-button" type="button" onClick={() => setIdentityFormOpen(false)} disabled={busy}>Annuler</button>
              </div>
            </form>
          </section>
        </div>
      )}

      {deleteConfirmation && (
        <div className="admin-project-modal-backdrop admin-confirm-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !busy) {
            setDeleteConfirmation(null);
            setDeleteError('');
          }
        }}>
          <section className="admin-confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="admin-delete-title" aria-describedby="admin-delete-description">
            <div className="admin-confirm-icon"><i className="bi bi-trash3" /></div>
            <span className="admin-eyebrow">CONFIRMATION</span>
            <h2 id="admin-delete-title">Supprimer {deleteConfirmation.kind === 'project' ? 'ce projet' : deleteConfirmation.kind === 'skill' ? 'cette compétence' : deleteConfirmation.kind === 'testimonial' ? 'ce témoignage' : 'ce service'} ?</h2>
            <p id="admin-delete-description">
              « {deleteConfirmation.item.name} » sera définitivement retiré du portfolio. Cette action est irréversible.
            </p>
            {deleteError && <div className="admin-alert admin-alert--error" role="alert">{deleteError}</div>}
            <div className="admin-confirm-actions">
              <button
                className="admin-secondary-button"
                type="button"
                onClick={() => { setDeleteConfirmation(null); setDeleteError(''); }}
                disabled={busy}
              >
                Annuler
              </button>
              <button className="admin-danger-button" type="button" onClick={confirmDelete} disabled={busy}>
                <i className="bi bi-trash3 me-2" />{busy ? 'Suppression…' : 'Supprimer'}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default Admin;
