# Digital Soft — API backend

API minimale (Node.js + Express) qui stocke les données de l'application
dans un fichier `data.json` et les sert via deux routes :

- `GET /api/data` — récupère toutes les données
- `PUT /api/data` — remplace toutes les données (sauvegarde automatique)

Toutes les routes (sauf `/api/health`) exigent un header `x-api-key`
correspondant à la variable d'environnement `API_KEY`.

## Important : limite du stockage par fichier

Cette version stocke les données dans un simple fichier `data.json` sur le
disque du serveur. C'est suffisant pour démarrer et tester avec votre
équipe, MAIS :

- Sur la plupart des hébergeurs **gratuits** (Render free, Railway free,
  Glitch...), le disque est effacé à chaque redémarrage ou mise en veille
  du service → vous risquez de perdre les données.
- Pour un usage réel en production, il faut soit choisir un hébergeur avec
  disque persistant (plan payant), soit migrer vers une vraie base de
  données (PostgreSQL, par exemple). Dites-le-moi si vous voulez cette
  version : je peux l'adapter.

Pour tester rapidement avec l'équipe, un VPS simple (où le disque ne
s'efface jamais) ou un hébergeur avec disque persistant payant est la
solution la plus fiable.

## Déploiement rapide (Render.com)

1. Créez un compte sur https://render.com
2. Mettez ces 3 fichiers (`server.js`, `package.json`, ce `README.md`) dans
   un dépôt GitHub (ou utilisez "Deploy from existing repo" si vous en avez
   déjà un).
3. Sur Render : **New + → Web Service** → connectez le dépôt.
4. Render détecte Node.js automatiquement.
   - Build command : `npm install`
   - Start command : `npm start`
5. Dans l'onglet **Environment**, ajoutez une variable :
   - `API_KEY` = une clé secrète de votre choix (ex: `digitalsoft-2026-xyz`)
6. Activez un **disque persistant** (Render → Disks → Add Disk, montez-le
   sur `/opt/render/project/src`) si vous voulez que les données survivent
   aux redéploiements. Sinon, passez à une vraie base de données plus tard.
7. Une fois déployé, notez l'URL fournie par Render, par exemple :
   `https://digital-soft-api.onrender.com`

Cette URL + la clé API sont les deux informations à entrer dans
l'application (écran "Paramètres serveur").

## Test rapide en local

```bash
npm install
API_KEY=test123 npm start
```

Puis testez avec :
```bash
curl -H "x-api-key: test123" http://localhost:3000/api/data
```
