# Backoffice local

Le backoffice Node.js fonctionne en local avec MySQL/MariaDB de XAMPP. Il permet de modifier les projets, les compétences, les services, la photo du hero et le logo, ainsi que de modérer les témoignages envoyés depuis le portfolio. Les témoignages restent privés tant qu'ils ne sont pas approuvés. Le backend crée automatiquement la base et ses tables au premier démarrage, puis ajoute le contenu initial uniquement si les tables sont vides.

## Première configuration

1. Démarrer **MySQL** depuis le panneau de contrôle XAMPP.
2. À la racine du projet, copier `.env.example` vers `.env` avec `Copy-Item .env.example .env`.
3. Dans `.env`, choisir un mot de passe administrateur privé d'au moins 12 caractères. Générer un secret de session avec `node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"` et remplacer `SESSION_SECRET` par la valeur affichée. Adapter `DB_USER` et `DB_PASSWORD` si l'installation XAMPP n'utilise pas `root` sans mot de passe.
4. Lancer `npm install` si les dépendances n'ont pas encore été installées.

## Démarrage en développement

Dans deux terminaux PowerShell ouverts à la racine du projet :

```powershell
npm run dev:server
```

```powershell
npm run dev
```

Ouvrir ensuite `http://localhost:5173/admin` et se connecter avec `ADMIN_PASSWORD`.

Les images importées sont stockées dans `uploads/`, ignoré par Git. Pour démarrer le site compilé avec son backend local, utiliser `npm start`.

Ce backoffice est destiné à un usage local. Pour publier les modifications sur un site hébergé, il faudra déployer aussi le backend et une base de données accessible par cet hébergement.
