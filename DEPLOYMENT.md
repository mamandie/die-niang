# Déploiement du portfolio

Le portfolio lit ses projets dans `lib/content.ts`. Il n’utilise aucune base de données et ne comporte pas d’espace d’administration.

## Formulaire de contact

Les messages sont envoyés par Resend à `dieniang32@gmail.com`. Le visiteur est défini comme adresse de réponse pour pouvoir lui répondre depuis la boîte de réception.

1. Créer un compte Resend avec `dieniang32@gmail.com`, ou se connecter au compte correspondant.
2. Dans [API Keys](https://resend.com/api-keys), créer une clé avec la permission **Sending access**.
3. Ajouter la clé à la variable `RESEND_API_KEY` dans Vercel, pour les environnements souhaités. Ne pas la publier dans GitHub.
4. `CONTACT_EMAIL_TO` est facultative : sa valeur par défaut est `dieniang32@gmail.com`.
5. Le champ `CONTACT_EMAIL_FROM` est facultatif. Le domaine de test `resend.dev` permet uniquement d’envoyer à l’adresse du propriétaire du compte Resend. Pour utiliser un autre destinataire, vérifier un domaine dans Resend et renseigner une adresse d’expédition de ce domaine.

Pour le développement local, copier `.env.example` vers `.env.local` et y renseigner la clé.

## Vercel

- Dépôt GitHub : publier les dernières modifications avant de lancer le déploiement.
- Nom du projet : `die-niang`.
- Framework : Next.js.
- Répertoire racine : `./`.
- Commande d’installation : `npm ci`.
- Commande de compilation : `npm run build`.
- Répertoire de sortie : valeur par défaut de Next.js.

Le site peut être compilé sans clé Resend. Le formulaire indique une erreur d’envoi tant que la clé n’est pas configurée. Après l’ajout ou la modification d’une variable sur Vercel, redéployer, puis vérifier la réception d’un message dans Gmail, y compris dans les indésirables.
