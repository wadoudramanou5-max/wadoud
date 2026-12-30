import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import session from 'express-session';
import { rateLimit } from 'express-rate-limit';
import mysql from 'mysql2/promise';
import multer from 'multer';
import { fileTypeFromBuffer } from 'file-type';
import { initialProjects, initialServices, initialSettings, initialSkills } from './seed.js';

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const uploadDirectory = path.join(rootDirectory, 'uploads');
const port = Number(process.env.PORT || 3001);
const databaseName = process.env.DB_NAME || 'wadoud_portfolio';
const adminPassword = process.env.ADMIN_PASSWORD || '';
const sessionSecret = process.env.SESSION_SECRET || '';

if (!/^[a-zA-Z0-9_]+$/.test(databaseName)) {
  throw new Error('DB_NAME may contain only letters, numbers, and underscores.');
}
if (adminPassword.length < 12 || adminPassword === 'change_this_to_a_long_private_password') {
  throw new Error('Set ADMIN_PASSWORD in .env to a private password of at least 12 characters.');
}
if (sessionSecret.length < 32 || sessionSecret === 'change_this_to_a_random_secret_at_least_32_characters') {
  throw new Error('Set SESSION_SECRET in .env to a random secret of at least 32 characters.');
}

const databaseOptions = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4',
};

const bootstrapConnection = await mysql.createConnection(databaseOptions);
await bootstrapConnection.query(
  `CREATE DATABASE IF NOT EXISTS \`${databaseName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
);
await bootstrapConnection.end();

const pool = mysql.createPool({ ...databaseOptions, database: databaseName });
await pool.query(`
  CREATE TABLE IF NOT EXISTS settings (
    setting_key VARCHAR(64) PRIMARY KEY,
    setting_value TEXT NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
`);
await pool.query(`
  CREATE TABLE IF NOT EXISTS skills (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    image_url TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
`);
await pool.query(`
  CREATE TABLE IF NOT EXISTS services (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    description TEXT NOT NULL,
    icon VARCHAR(64) NOT NULL DEFAULT 'bi-code-slash',
    sort_order INT NOT NULL DEFAULT 0
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
`);
await pool.query(`
  CREATE TABLE IF NOT EXISTS projects (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(120) NOT NULL UNIQUE,
    name VARCHAR(160) NOT NULL,
    category VARCHAR(160) NOT NULL,
    description TEXT NOT NULL,
    project_url TEXT NULL,
    image_url TEXT NULL,
    type_label VARCHAR(120) NULL,
    art VARCHAR(32) NULL,
    sort_order INT NOT NULL DEFAULT 0
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
`);
await pool.query(`
  CREATE TABLE IF NOT EXISTS testimonials (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    position VARCHAR(120) NOT NULL DEFAULT '',
    quote TEXT NOT NULL,
    consent TINYINT(1) NOT NULL DEFAULT 0,
    status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX testimonials_status_created (status, created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
`);

for (const [key, value] of Object.entries(initialSettings)) {
  await pool.execute(
    'INSERT IGNORE INTO settings (setting_key, setting_value) VALUES (?, ?)',
    [key, value],
  );
}

const [[skillCount]] = await pool.query('SELECT COUNT(*) AS count FROM skills');
if (skillCount.count === 0) {
  for (const [index, skill] of initialSkills.entries()) {
    await pool.execute(
      'INSERT INTO skills (name, image_url, sort_order) VALUES (?, ?, ?)',
      [skill.name, skill.imageUrl, index],
    );
  }
}

const [[serviceCount]] = await pool.query('SELECT COUNT(*) AS count FROM services');
if (serviceCount.count === 0) {
  for (const [index, service] of initialServices.entries()) {
    await pool.execute(
      'INSERT INTO services (name, description, icon, sort_order) VALUES (?, ?, ?, ?)',
      [service.name, service.description, service.icon, index],
    );
  }
}

const [[projectCount]] = await pool.query('SELECT COUNT(*) AS count FROM projects');
if (projectCount.count === 0) {
  for (const [index, project] of initialProjects.entries()) {
    await pool.execute(
      `INSERT INTO projects
        (slug, name, category, description, project_url, type_label, art, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        project.slug,
        project.name,
        project.category,
        project.description,
        project.projectUrl || null,
        project.type || null,
        project.art || null,
        index,
      ],
    );
  }
}

await fs.mkdir(uploadDirectory, { recursive: true });

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(session({
  name: 'wadoud.admin',
  secret: sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'strict',
    secure: false,
    maxAge: 8 * 60 * 60 * 1000,
  },
}));
app.use('/uploads', express.static(uploadDirectory, { fallthrough: false, maxAge: '1d' }));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Trop de tentatives. Réessaie dans 15 minutes.' },
});

const testimonialSubmissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Trop de témoignages envoyés. Réessaie dans 15 minutes.' },
});

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024, files: 1 },
  fileFilter: (_request, file, callback) => {
    const supportedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!supportedTypes.includes(file.mimetype)) {
      callback(new Error('Format non accepté. Utilise une image JPG, PNG ou WebP.'));
      return;
    }
    callback(null, true);
  },
});

function isAdmin(request) {
  return request.session.isAdmin === true;
}

function requireAdmin(request, response, next) {
  if (!isAdmin(request)) {
    response.status(401).json({ error: 'Connecte-toi pour effectuer cette action.' });
    return;
  }
  next();
}

function toProject(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    description: row.description,
    link: row.project_url || '',
    image: row.image_url || '',
    type: row.type_label || '',
    art: row.art || '',
    sortOrder: row.sort_order,
  };
}

function toSkill(row) {
  return {
    id: row.id,
    name: row.name,
    image: row.image_url,
    sortOrder: row.sort_order,
  };
}

async function getPublicContent() {
  const [settingsRows] = await pool.query('SELECT setting_key, setting_value FROM settings');
  const [skillRows] = await pool.query('SELECT * FROM skills ORDER BY sort_order, id');
  const [serviceRows] = await pool.query('SELECT * FROM services ORDER BY sort_order, id');
  const [projectRows] = await pool.query('SELECT * FROM projects ORDER BY sort_order, id');
  const [testimonialRows] = await pool.query(
    `SELECT id, name, position, quote, created_at FROM testimonials
     WHERE status = 'approved' ORDER BY created_at DESC, id DESC`,
  );
  const settings = { ...initialSettings };
  for (const row of settingsRows) settings[row.setting_key] = row.setting_value;
  return {
    settings,
    skills: skillRows.map(toSkill),
    services: serviceRows.map((row) => ({
      id: row.id,
      name: row.name,
      description: row.description,
      icon: row.icon,
      sortOrder: row.sort_order,
    })),
    projects: projectRows.map(toProject),
    testimonials: testimonialRows.map((row) => ({
      id: row.id,
      author: row.name,
      position: row.position,
      quote: row.quote,
    })),
  };
}

app.get('/api/content', async (_request, response, next) => {
  try {
    response.set('Cache-Control', 'no-store');
    response.json(await getPublicContent());
  } catch (error) {
    next(error);
  }
});

app.post('/api/testimonials', testimonialSubmissionLimiter, async (request, response, next) => {
  const { name, position = '', quote, consent } = request.body || {};
  if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
    response.status(400).json({ error: 'Indique ton nom (2 à 100 caractères).' });
    return;
  }
  if (typeof position !== 'string' || position.trim().length > 120) {
    response.status(400).json({ error: 'La fonction ou l’entreprise ne peut pas dépasser 120 caractères.' });
    return;
  }
  if (typeof quote !== 'string' || quote.trim().length < 10 || quote.trim().length > 1200) {
    response.status(400).json({ error: 'Le témoignage doit contenir entre 10 et 1 200 caractères.' });
    return;
  }
  if (consent !== true) {
    response.status(400).json({ error: 'Confirme ton accord avant d’envoyer le témoignage.' });
    return;
  }

  try {
    await pool.execute(
      'INSERT INTO testimonials (name, position, quote, consent, status) VALUES (?, ?, ?, 1, ?)',
      [name.trim(), position.trim(), quote.trim(), 'pending'],
    );
    response.status(201).json({
      message: 'Merci pour ton témoignage ! Il sera publié après validation.',
    });
  } catch (error) {
    next(error);
  }
});

app.post('/api/admin/login', loginLimiter, (request, response, next) => {
  const submittedPassword = request.body?.password;
  if (typeof submittedPassword !== 'string') {
    response.status(400).json({ error: 'Entre ton mot de passe.' });
    return;
  }

  const expected = Buffer.from(adminPassword);
  const received = Buffer.from(submittedPassword);
  if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) {
    response.status(401).json({ error: 'Mot de passe incorrect.' });
    return;
  }

  request.session.regenerate((error) => {
    if (error) {
      next(error);
      return;
    }
    request.session.isAdmin = true;
    request.session.save((saveError) => {
      if (saveError) {
        next(saveError);
        return;
      }
      response.json({ authenticated: true });
    });
  });
});

app.get('/api/admin/session', (request, response) => {
  response.json({ authenticated: isAdmin(request) });
});

app.post('/api/admin/logout', requireAdmin, (request, response, next) => {
  request.session.destroy((error) => {
    if (error) {
      next(error);
      return;
    }
    response.clearCookie('wadoud.admin', { httpOnly: true, sameSite: 'strict' });
    response.json({ authenticated: false });
  });
});

app.get('/api/admin/testimonials', requireAdmin, async (_request, response, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, position, quote, status, created_at AS createdAt
       FROM testimonials ORDER BY
         CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END,
         created_at DESC, id DESC`,
    );
    response.json({
      testimonials: rows.map((row) => ({
        ...row,
        createdAt: row.createdAt.toISOString(),
      })),
    });
  } catch (error) {
    next(error);
  }
});

app.patch('/api/admin/testimonials/:id', requireAdmin, async (request, response, next) => {
  const id = Number(request.params.id);
  const { status } = request.body || {};
  if (!Number.isInteger(id) || id < 1 || !['approved', 'rejected'].includes(status)) {
    response.status(400).json({ error: 'Identifiant ou décision de modération invalide.' });
    return;
  }
  try {
    const [result] = await pool.execute(
      'UPDATE testimonials SET status = ? WHERE id = ?',
      [status, id],
    );
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Témoignage introuvable.' });
      return;
    }
    response.json({ id, status });
  } catch (error) {
    next(error);
  }
});

app.delete('/api/admin/testimonials/:id', requireAdmin, async (request, response, next) => {
  const id = Number(request.params.id);
  if (!Number.isInteger(id) || id < 1) {
    response.status(400).json({ error: 'Identifiant de témoignage invalide.' });
    return;
  }
  try {
    const [result] = await pool.execute(
      'DELETE FROM testimonials WHERE id = ?',
      [id],
    );
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Témoignage introuvable.' });
      return;
    }
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.put('/api/admin/settings', requireAdmin, async (request, response, next) => {
  const allowedSettings = ['logoText', 'logoSuffix', 'logoImage', 'heroImage'];
  const entries = allowedSettings
    .filter((key) => typeof request.body?.[key] === 'string')
    .map((key) => [key, request.body[key].trim()]);
  if (entries.length === 0) {
    response.status(400).json({ error: 'Aucun réglage valide à enregistrer.' });
    return;
  }

  try {
    for (const [key, value] of entries) {
      await pool.execute(
        `INSERT INTO settings (setting_key, setting_value) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [key, value],
      );
    }
    response.json({ settings: (await getPublicContent()).settings });
  } catch (error) {
    next(error);
  }
});

app.post('/api/admin/upload', requireAdmin, imageUpload.single('image'), async (request, response, next) => {
  if (!request.file) {
    response.status(400).json({ error: 'Sélectionne une image à envoyer.' });
    return;
  }

  try {
    const detectedType = await fileTypeFromBuffer(request.file.buffer);
    const extensions = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
    const extension = detectedType && extensions[detectedType.mime];
    if (!extension) {
      response.status(400).json({ error: 'Le fichier sélectionné ne semble pas être une image JPG, PNG ou WebP valide.' });
      return;
    }
    const filename = `${crypto.randomUUID()}.${extension}`;
    await fs.writeFile(path.join(uploadDirectory, filename), request.file.buffer, { flag: 'wx' });
    response.status(201).json({ url: `/uploads/${filename}` });
  } catch (error) {
    next(error);
  }
});

app.post('/api/admin/skills', requireAdmin, async (request, response, next) => {
  const { name, image } = request.body || {};
  if (typeof name !== 'string' || !name.trim() || typeof image !== 'string' || !image.trim()) {
    response.status(400).json({ error: 'Le nom et l’URL ou l’image de la compétence sont obligatoires.' });
    return;
  }
  try {
    const [[orderRow]] = await pool.query('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM skills');
    const [result] = await pool.execute(
      'INSERT INTO skills (name, image_url, sort_order) VALUES (?, ?, ?)',
      [name.trim().slice(0, 100), image.trim().slice(0, 2000), orderRow.next_order],
    );
    const [[row]] = await pool.execute('SELECT * FROM skills WHERE id = ?', [result.insertId]);
    response.status(201).json({ skill: toSkill(row) });
  } catch (error) {
    next(error);
  }
});

app.put('/api/admin/skills/:id', requireAdmin, async (request, response, next) => {
  const id = Number(request.params.id);
  const { name, image } = request.body || {};
  if (!Number.isInteger(id) || id < 1 || typeof name !== 'string' || !name.trim() || typeof image !== 'string' || !image.trim()) {
    response.status(400).json({ error: 'Vérifie le nom, l’image et l’identifiant de la compétence.' });
    return;
  }
  try {
    const [result] = await pool.execute(
      'UPDATE skills SET name = ?, image_url = ? WHERE id = ?',
      [name.trim().slice(0, 100), image.trim().slice(0, 2000), id],
    );
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Compétence introuvable.' });
      return;
    }
    const [[row]] = await pool.execute('SELECT * FROM skills WHERE id = ?', [id]);
    response.json({ skill: toSkill(row) });
  } catch (error) {
    next(error);
  }
});

app.delete('/api/admin/skills/:id', requireAdmin, async (request, response, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM skills WHERE id = ?', [Number(request.params.id)]);
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Compétence introuvable.' });
      return;
    }
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

function validateService(body) {
  if (!body || typeof body.name !== 'string' || !body.name.trim()
    || typeof body.description !== 'string' || !body.description.trim()) {
    return 'Le nom et la description du service sont obligatoires.';
  }
  if (body.icon !== undefined && typeof body.icon !== 'string') {
    return 'L’icône du service est invalide.';
  }
  return null;
}

app.post('/api/admin/services', requireAdmin, async (request, response, next) => {
  const errorMessage = validateService(request.body);
  if (errorMessage) {
    response.status(400).json({ error: errorMessage });
    return;
  }
  try {
    const [[orderRow]] = await pool.query('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM services');
    const [result] = await pool.execute(
      'INSERT INTO services (name, description, icon, sort_order) VALUES (?, ?, ?, ?)',
      [
        request.body.name.trim().slice(0, 160),
        request.body.description.trim(),
        request.body.icon?.trim().slice(0, 64) || 'bi-code-slash',
        orderRow.next_order,
      ],
    );
    const [[row]] = await pool.execute('SELECT * FROM services WHERE id = ?', [result.insertId]);
    response.status(201).json({
      service: {
        id: row.id,
        name: row.name,
        description: row.description,
        icon: row.icon,
        sortOrder: row.sort_order,
      },
    });
  } catch (error) {
    next(error);
  }
});

app.put('/api/admin/services/:id', requireAdmin, async (request, response, next) => {
  const id = Number(request.params.id);
  const errorMessage = validateService(request.body);
  if (errorMessage || !Number.isInteger(id) || id < 1) {
    response.status(400).json({ error: errorMessage || 'Identifiant de service invalide.' });
    return;
  }
  try {
    const [result] = await pool.execute(
      'UPDATE services SET name = ?, description = ?, icon = ? WHERE id = ?',
      [
        request.body.name.trim().slice(0, 160),
        request.body.description.trim(),
        request.body.icon?.trim().slice(0, 64) || 'bi-code-slash',
        id,
      ],
    );
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Service introuvable.' });
      return;
    }
    const [[row]] = await pool.execute('SELECT * FROM services WHERE id = ?', [id]);
    response.json({
      service: {
        id: row.id,
        name: row.name,
        description: row.description,
        icon: row.icon,
        sortOrder: row.sort_order,
      },
    });
  } catch (error) {
    next(error);
  }
});

app.delete('/api/admin/services/:id', requireAdmin, async (request, response, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM services WHERE id = ?', [Number(request.params.id)]);
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Service introuvable.' });
      return;
    }
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

function validateProject(body) {
  const requiredFields = ['name', 'category', 'description'];
  if (!body || requiredFields.some((field) => typeof body[field] !== 'string' || !body[field].trim())) {
    return 'Le nom, la catégorie et la description sont obligatoires.';
  }
  for (const field of ['link', 'image', 'type', 'art']) {
    if (body[field] !== undefined && typeof body[field] !== 'string') {
      return `Le champ ${field} est invalide.`;
    }
  }
  return null;
}

function slugFromName(name) {
  return name.normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 120);
}

app.post('/api/admin/projects', requireAdmin, async (request, response, next) => {
  const errorMessage = validateProject(request.body);
  if (errorMessage) {
    response.status(400).json({ error: errorMessage });
    return;
  }
  try {
    const body = request.body;
    const slug = slugFromName(body.name);
    const [[orderRow]] = await pool.query('SELECT COALESCE(MAX(sort_order), -1) + 1 AS next_order FROM projects');
    const [result] = await pool.execute(
      `INSERT INTO projects
        (slug, name, category, description, project_url, image_url, type_label, art, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        body.name.trim().slice(0, 160),
        body.category.trim().slice(0, 160),
        body.description.trim(),
        body.link?.trim().slice(0, 2000) || null,
        body.image?.trim().slice(0, 2000) || null,
        body.type?.trim().slice(0, 120) || null,
        ['dashboard', 'mobile', 'identity'].includes(body.art) ? body.art : null,
        orderRow.next_order,
      ],
    );
    const [[row]] = await pool.execute('SELECT * FROM projects WHERE id = ?', [result.insertId]);
    response.status(201).json({ project: toProject(row) });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      response.status(409).json({ error: 'Un projet avec ce nom existe déjà.' });
      return;
    }
    next(error);
  }
});

app.put('/api/admin/projects/:id', requireAdmin, async (request, response, next) => {
  const errorMessage = validateProject(request.body);
  const id = Number(request.params.id);
  if (errorMessage || !Number.isInteger(id) || id < 1) {
    response.status(400).json({ error: errorMessage || 'Identifiant de projet invalide.' });
    return;
  }
  try {
    const body = request.body;
    const [result] = await pool.execute(
      `UPDATE projects SET slug = ?, name = ?, category = ?, description = ?,
        project_url = ?, image_url = ?, type_label = ?, art = ? WHERE id = ?`,
      [
        slugFromName(body.name),
        body.name.trim().slice(0, 160),
        body.category.trim().slice(0, 160),
        body.description.trim(),
        body.link?.trim().slice(0, 2000) || null,
        body.image?.trim().slice(0, 2000) || null,
        body.type?.trim().slice(0, 120) || null,
        ['dashboard', 'mobile', 'identity'].includes(body.art) ? body.art : null,
        id,
      ],
    );
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Projet introuvable.' });
      return;
    }
    const [[row]] = await pool.execute('SELECT * FROM projects WHERE id = ?', [id]);
    response.json({ project: toProject(row) });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      response.status(409).json({ error: 'Un projet avec ce nom existe déjà.' });
      return;
    }
    next(error);
  }
});

app.delete('/api/admin/projects/:id', requireAdmin, async (request, response, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM projects WHERE id = ?', [Number(request.params.id)]);
    if (!result.affectedRows) {
      response.status(404).json({ error: 'Projet introuvable.' });
      return;
    }
    response.status(204).end();
  } catch (error) {
    next(error);
  }
});

app.use('/api', (_request, response) => {
  response.status(404).json({ error: 'Route API introuvable.' });
});

app.use((error, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }
  console.error(error);
  const status = error instanceof multer.MulterError ? 400 : 500;
  response.status(status).json({
    error: status === 400 ? error.message : 'Une erreur serveur est survenue. Consulte le terminal Node.js.',
  });
});

app.use(express.static(path.join(rootDirectory, 'dist')));
app.get('/{*path}', (_request, response) => {
  response.sendFile(path.join(rootDirectory, 'dist', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Backoffice prêt sur http://localhost:${port}/admin`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, async () => {
    await pool.end();
    process.exit(0);
  });
}
