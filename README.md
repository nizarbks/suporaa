# Landing page — Stand Magnétique

Landing page prête pour GitHub + Netlify. Les commandes sont envoyées par e-mail avec Resend.

## Déploiement

1. Importez ce dossier dans un dépôt GitHub, puis choisissez **Add new site → Import an existing project** dans Netlify.
2. Dans Netlify, ouvrez **Site configuration → Environment variables** et ajoutez :
   - `RESEND_API_KEY` : votre clé API Resend.
   - `ORDER_RECIPIENT` : `nizarbks59@gmail.com`.
   - `RESEND_FROM` : une adresse d'expédition vérifiée dans Resend, par exemple `Commandes <orders@votredomaine.com>`.
3. Déployez. Netlify installera automatiquement la dépendance Resend et publiera la fonction `order`.

> Important : Resend demande un domaine expéditeur vérifié. Ne mettez jamais la clé `RESEND_API_KEY` dans le code ou dans GitHub.
