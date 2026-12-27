# CypherDev — Site vitrine

Site vitrine de CypherDev (développement FiveM sur mesure), hébergé sur **Cloudflare Workers**.

En ligne : https://cypherdev-site.lykoslegoatdev.workers.dev/

## Structure

| Fichier | Rôle |
|---|---|
| `index.html` | Page unique : hero, services, réalisations, stack, méthode, FAQ, contact |
| `style.css` | Thème sombre (accent vert), responsive mobile/desktop |
| `app.js` | Menu mobile, animations au scroll, terminal, FAQ, fond animé |
| `wrangler.jsonc` | Configuration du Worker Cloudflare (fichiers statiques) |

Aucune dépendance, aucun build : ce sont des fichiers statiques.

## Mise à jour et déploiement

Le dépôt GitHub `CypherDev121/cypherdev-site` est relié au Worker Cloudflare.
Un `git push` sur la branche `main` reconstruit et publie le site automatiquement (Workers Builds).
Le déploiement prend en général moins d'une minute.

Déploiement manuel (optionnel) :

```bash
npx wrangler deploy
```

(Il faut être connecté à Cloudflare : `npx wrangler login`, ou définir la variable `CLOUDFLARE_API_TOKEN`.)

## Modifier le contenu

- Textes et sections : `index.html`
- Couleurs (vert `#4ade80`, fond `#0b0d10`) : variables `:root` en haut de `style.css`
- Liens Discord / GitHub : section `#contact` dans `index.html`
