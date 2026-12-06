# Administration du portfolio

Le portfolio et son administration vivent dans la même application Next.js. PostgreSQL stocke les projets, leurs traductions, les technologies, les administrateurs et les sessions.

## Configuration locale

1. Démarrer PostgreSQL : `sudo systemctl start postgresql`.
2. Créer la base `portfolio` dans pgAdmin.
3. Copier `.env.example` vers `.env.local` et renseigner les valeurs localement. L’email administrateur prévu est `dieniang32@gmail.com`.
4. Utiliser un mot de passe administrateur d’au moins 12 caractères.
5. Appliquer la première migration avec `npm run db:migrate -- --name init`.
6. Créer le compte administrateur avec `npm run db:seed`.
7. Démarrer l’application avec `npm run dev` puis ouvrir `/admin/login`.

Ne jamais committer `.env.local`. Les images déjà présentes peuvent utiliser un chemin `/project-xxx.png`. Pour les nouveaux fichiers en production, connecter un stockage objet tel que Vercel Blob et conserver uniquement l’URL dans PostgreSQL.

## Architecture

- `modules/*/domain` : modèles et règles métier sans dépendance technique.
- `modules/*/application` : cas d’utilisation et contrats de dépôts.
- `modules/*/infrastructure` : implémentations Prisma, PostgreSQL et sécurité.
- `modules/*/presentation` : actions serveur et validation des entrées.
- `app/admin` : composition des pages et protection de l’interface.

La page publique utilise PostgreSQL lorsqu’il est configuré et conserve les projets statiques actuels comme solution de secours.
